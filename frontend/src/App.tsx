import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Bot, BookOpen, Check, Heart, Menu, MessageCircle, Search, Send, Sparkles, Star, X } from "lucide-react";
import { createPaymentOrder, fetchSchools, login, recommend, register } from "./api";
import { schools as fallbackSchools } from "./data";
import type { AuthUser, Recommendation, School } from "./types";

type ModalState = "auth" | "recommend" | "payment" | null;
type ChatMessage = { role: "bot" | "user"; text: string };

const quizQuestions = [
  {
    question: "Which learning style suits your child best?",
    options: [
      { label: "Structured and exam-focused", value: "CBSE" },
      { label: "Balanced academics and activities", value: "ICSE" },
      { label: "Inquiry-led and international", value: "IB" }
    ]
  },
  {
    question: "Where would a manageable commute be?",
    options: [
      { label: "South Mumbai", value: "South Mumbai" },
      { label: "Western suburbs", value: "Western Suburbs" },
      { label: "Navi Mumbai or Thane", value: "Navi Mumbai" }
    ]
  },
  {
    question: "What matters most in a school?",
    options: [
      { label: "Strong academics", value: "academics" },
      { label: "Sports and creative activities", value: "activities" },
      { label: "Wellbeing and individual attention", value: "wellbeing" }
    ]
  },
  {
    question: "What is your annual fee comfort range?",
    options: [
      { label: "Under ₹1 lakh", value: "100000" },
      { label: "₹1–3 lakh", value: "300000" },
      { label: "₹3 lakh or above", value: "600000" }
    ]
  }
];

function App() {
  const [schools, setSchools] = useState<School[]>(fallbackSchools);
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [board, setBoard] = useState("");
  const [favorites, setFavorites] = useState<string[]>(() => JSON.parse(localStorage.getItem("schoolscout_favorites") || "[]"));
  const [selected, setSelected] = useState<School | null>(null);
  const [modal, setModal] = useState<ModalState>(null);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [user, setUser] = useState<AuthUser | null>(() => JSON.parse(localStorage.getItem("schoolscout_user") || "null"));
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: "bot", text: "Hi! I’m Scout AI. Ask me about boards, locations, fees or the best school fit for your child." }
  ]);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [quizComplete, setQuizComplete] = useState(false);

  useEffect(() => {
    fetchSchools()
      .then(setSchools)
      .catch(() => {
        setToast("Unable to load schools. Please check that the API server is running.");
      });
  }, []);

  useEffect(() => {
    localStorage.setItem("schoolscout_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const filtered = useMemo(() => schools.filter((school) =>
    (!query || `${school.name} ${school.location} ${school.board}`.toLowerCase().includes(query.toLowerCase())) &&
    (!region || school.region === region) &&
    (!board || school.board === board)
  ), [schools, query, region, board]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const handleAuth = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    try {
      const result = authMode === "login"
        ? await login(email, password)
        : await register(String(form.get("name")), email, password);
      localStorage.setItem("schoolscout_token", result.token);
      localStorage.setItem("schoolscout_user", JSON.stringify(result.user));
      setUser(result.user);
      setModal(null);
      notify(`Welcome, ${result.user.name}`);
    } catch {
      notify("Authentication requires the API server. Please try again.");
    }
  };

  const handleRecommendations = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const preferences = Object.fromEntries([...form.entries()].map(([key, value]) => [key, String(value)]));
    try {
      const results = await recommend(preferences);
      setRecommendations(results);
    } catch {
      notify("Recommendation service is unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    try {
      const order = await createPaymentOrder(49900);
      notify(`Payment order ${order.orderId} created securely`);
      setModal(null);
    } catch {
      notify("Payment service requires API credentials.");
    }
  };

  const handleChat = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = chatInput.trim();
    if (!message) return;
    const lowerMessage = message.toLowerCase();
    let response = "I can help with that. Choose a board, area and fee range in the quiz for a personalised shortlist.";
    if (lowerMessage.includes("cbse")) response = "CBSE options include Ryan International, Podar, DAV Public School, EuroSchool and Ryan International Navi Mumbai.";
    if (lowerMessage.includes("icse")) response = "Popular ICSE choices include Cathedral & John Connon, Bombay Scottish, Greenlawns and Singhania School.";
    if (lowerMessage.includes("ib")) response = "For an IB pathway, explore Jamnabai Narsee, Dhirubhai Ambani and NES International.";
    if (lowerMessage.includes("fee") || lowerMessage.includes("budget")) response = "The listed annual fees range from ₹30K to ₹8L. Use the quiz to filter by your budget.";
    if (lowerMessage.includes("thane")) response = "In Thane, explore Singhania School and EuroSchool.";
    if (lowerMessage.includes("navi")) response = "In Navi Mumbai, consider DAV Public School and Ryan International Navi Mumbai.";
    setChatMessages((current) => [...current, { role: "user", text: message }, { role: "bot", text: response }]);
    setChatInput("");
  };

  const answerQuiz = (answer: string) => {
    const answers = [...quizAnswers, answer];
    setQuizAnswers(answers);
    if (quizStep === quizQuestions.length - 1) {
      setQuizComplete(true);
      return;
    }
    setQuizStep((current) => current + 1);
  };

  const resetQuiz = () => {
    setQuizAnswers([]);
    setQuizStep(0);
    setQuizComplete(false);
  };

  const quizMatches = useMemo(() => {
    const boardPreference = quizAnswers[0];
    const regionPreference = quizAnswers[1];
    const budgetPreference = Number(quizAnswers[3] || 600000);
    return fallbackSchools
      .filter((school) => (!boardPreference || school.board === boardPreference) &&
        (!regionPreference || school.region === regionPreference) &&
        school.feeValue <= budgetPreference)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
  }, [quizAnswers]);

  const logout = () => {
    localStorage.removeItem("schoolscout_token");
    localStorage.removeItem("schoolscout_user");
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2 font-display text-xl font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet text-white"><BookOpen size={20} /></span>
            School<span className="text-violet">Scout</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#schools">Explore schools</a><a href="#ai-guide">AI guide</a><a href="#quiz">School quiz</a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <button className="relative grid h-10 w-10 place-items-center rounded-full border bg-white" aria-label="Saved schools">
              <Heart size={18} /><span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1 text-[10px] font-bold text-white">{favorites.length}</span>
            </button>
            {user ? <button onClick={logout} className="rounded-lg border px-4 py-2 text-sm font-bold">Hi, {user.name}</button> :
              <button onClick={() => setModal("auth")} className="rounded-lg bg-violet px-5 py-2.5 text-sm font-bold text-white">Sign in</button>}
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="grid gap-4 border-t bg-white px-5 py-5 font-semibold md:hidden"><a href="#schools">Explore schools</a><a href="#ai-guide">AI guide</a><a href="#quiz">School quiz</a><button onClick={() => setModal("auth")} className="rounded-lg bg-violet px-4 py-3 text-white">Sign in</button></nav>}
      </header>

      <main>
        <section className="relative overflow-hidden bg-[linear-gradient(120deg,#f3f0ff,#fffafa)]">
          <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-violet"><span className="h-0.5 w-6 bg-violet" />Mumbai school search, simplified</div>
              <h1 className="max-w-2xl font-display text-5xl font-extrabold leading-[1.05] tracking-[-.055em] md:text-7xl">Find a school where your child will <span className="text-violet">thrive.</span></h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">Explore 15 trusted Mumbai schools, compare what matters and build your shortlist with confidence.</p>
              <form onSubmit={(event) => { event.preventDefault(); document.getElementById("schools")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row">
                <label className="flex flex-1 items-center gap-3 px-3"><Search size={19} className="text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 py-3 outline-none" placeholder="School, locality or board" /></label>
                <select value={region} onChange={(event) => setRegion(event.target.value)} className="rounded-lg border-0 bg-slate-50 px-3 py-3 outline-none"><option value="">All Mumbai</option>{["South Mumbai", "Western Suburbs", "Eastern Suburbs", "Navi Mumbai", "Thane"].map((item) => <option key={item}>{item}</option>)}</select>
                <button className="rounded-xl bg-violet px-6 py-3 font-bold text-white">Search</button>
              </form>
              <button onClick={() => setModal("recommend")} className="mt-5 flex items-center gap-2 text-sm font-bold text-violet"><Sparkles size={17} /> Get AI-powered recommendations <ArrowRight size={15} /></button>
            </div>
            <div className="relative hidden lg:block">
              <img className="h-[470px] w-full rounded-[48%_48%_24px_24px] object-cover shadow-2xl" src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85" alt="Students in a classroom" />
              <div className="absolute -left-8 top-14 rounded-xl bg-white p-4 shadow-xl"><strong className="block text-sm">Compare schools</strong><span className="text-xs text-slate-500">Side-by-side insights</span></div>
              <div className="absolute -right-5 bottom-10 rounded-xl bg-white p-4 shadow-xl"><strong className="block text-sm">Parent approved</strong><span className="text-xs text-slate-500">Real ratings and reviews</span></div>
            </div>
          </div>
        </section>

        <section id="schools" className="mx-auto max-w-7xl px-5 py-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div><p className="text-xs font-bold uppercase tracking-[.18em] text-violet">Explore Mumbai</p><h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight">Schools worth knowing</h2><p className="mt-2 text-slate-500">Handpicked options for every kind of learner.</p></div>
            <button onClick={() => { setQuery(""); setRegion(""); setBoard(""); }} className="text-sm font-bold text-violet">Clear filters</button>
          </div>
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2">{["", "CBSE", "ICSE", "IB", "IGCSE", "SSC"].map((item) => <button key={item} onClick={() => setBoard(item)} className={`whitespace-nowrap rounded-full border px-5 py-2 text-sm font-semibold ${board === item ? "border-violet bg-violet text-white" : "bg-white"}`}>{item || "All boards"}</button>)}</div>
          <p className="mb-5 text-sm text-slate-500"><strong className="text-ink">{filtered.length}</strong> schools found</p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((school) => (
              <article key={school._id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-52"><img className="h-full w-full object-cover" src={school.image} alt={school.name} loading="lazy" /><span className="absolute left-3 top-3 rounded-md bg-violet px-2 py-1 text-[10px] font-bold uppercase text-white">{school.board}</span><button onClick={() => toggleFavorite(school._id)} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white shadow"><Heart size={17} fill={favorites.includes(school._id) ? "#f27867" : "none"} className={favorites.includes(school._id) ? "text-coral" : ""} /></button></div>
                <div className="p-5"><div className="flex justify-between text-xs text-slate-500"><span>{school.location}</span><span className="font-bold text-amber-600"><Star size={12} className="inline fill-amber-400" /> {school.rating}</span></div><h3 className="mt-3 font-display text-lg font-extrabold">{school.name}</h3><p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">{school.description}</p><div className="mt-4 flex items-end justify-between border-t pt-4"><div><small className="text-[10px] uppercase text-slate-400">Annual fees</small><strong className="block text-sm">{school.fees}</strong></div><button onClick={() => setSelected(school)} className="text-sm font-bold text-violet">View details</button></div></div>
              </article>
            ))}
          </div>
          {!filtered.length && <div className="rounded-2xl border bg-white py-16 text-center"><h3 className="font-display text-xl font-bold">No schools found</h3><p className="mt-2 text-slate-500">Try changing your filters.</p></div>}
        </section>

        <section id="how" className="bg-violet/5 py-24">
          <div className="mx-auto max-w-7xl px-5"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-violet">Simple and stress-free</p><h2 className="mt-3 font-display text-4xl font-extrabold">Three steps to a better shortlist</h2></div><div className="mt-12 grid gap-5 md:grid-cols-3">{[["01", "Discover", "Search by location, board, grade and what matters to your family."], ["02", "Compare", "Review fees, curriculum, facilities and ratings side by side."], ["03", "Connect", "Save favourites and get practical guidance from an expert."]].map(([number, title, copy]) => <article key={number} className="relative rounded-2xl border border-violet/10 bg-white p-8"><span className="absolute right-6 top-4 font-display text-4xl font-extrabold text-violet/10">{number}</span><h3 className="font-display text-xl font-extrabold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-500">{copy}</p></article>)}</div></div>
        </section>

        <section id="ai-guide" className="mx-auto max-w-7xl px-5 py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-violet">Scout AI</p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight">Ask questions. Get a clearer shortlist.</h2>
              <p className="mt-5 max-w-xl leading-relaxed text-slate-600">Chat with Scout AI about boards, locations, fees and school features. It gives you a practical starting point without the endless tabs.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {["Compare CBSE vs ICSE", "Find schools under ₹1 lakh", "Explore IB schools", "Shortlist by location"].map((item) => <button key={item} onClick={() => { setChatOpen(true); setChatInput(item); }} className="rounded-xl border bg-white p-4 text-left text-sm font-semibold hover:border-violet hover:text-violet">{item} <ArrowRight size={14} className="ml-1 inline" /></button>)}
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border bg-white shadow-xl">
              <div className="flex items-center gap-3 bg-violet px-6 py-5 text-white"><span className="grid h-10 w-10 place-items-center rounded-full bg-white/15"><Bot size={21} /></span><div><strong>Scout AI</strong><p className="text-xs text-violet-100">Online · Mumbai school guide</p></div></div>
              <div className="h-72 overflow-y-auto p-5">
                {chatMessages.map((message, index) => <div key={`${message.role}-${index}`} className={`mb-3 flex ${message.role === "user" ? "justify-end" : "justify-start"}`}><p className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${message.role === "user" ? "rounded-br-sm bg-violet text-white" : "rounded-bl-sm bg-slate-100 text-slate-700"}`}>{message.text}</p></div>)}
              </div>
              <form onSubmit={handleChat} className="flex gap-2 border-t p-4"><input value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder="Ask about a school..." className="min-w-0 flex-1 rounded-xl border px-4 py-3 outline-none focus:border-violet" /><button aria-label="Send message" className="grid h-12 w-12 place-items-center rounded-xl bg-violet text-white"><Send size={18} /></button></form>
            </div>
          </div>
        </section>

        <section id="quiz" className="bg-ink py-24 text-white">
          <div className="mx-auto max-w-4xl px-5">
            <div className="text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-violet-200">2-minute school quiz</p><h2 className="mt-3 font-display text-4xl font-extrabold">Find your family's school fit</h2><p className="mt-3 text-slate-300">Answer four simple questions for a tailored Mumbai shortlist.</p></div>
            <div className="mt-10 rounded-3xl bg-white p-6 text-ink shadow-2xl md:p-10">
              {!quizComplete ? <>
                <div className="mb-7 flex items-center justify-between text-sm"><span className="font-bold text-violet">Question {quizStep + 1} of {quizQuestions.length}</span><span className="text-slate-400">{Math.round(((quizStep + 1) / quizQuestions.length) * 100)}% complete</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-violet transition-all" style={{ width: `${((quizStep + 1) / quizQuestions.length) * 100}%` }} /></div>
                <h3 className="mt-8 font-display text-2xl font-extrabold">{quizQuestions[quizStep]?.question}</h3>
                <div className="mt-6 grid gap-3">{quizQuestions[quizStep]?.options.map((option) => <button key={option.value} onClick={() => answerQuiz(option.value)} className="rounded-xl border p-4 text-left font-semibold hover:border-violet hover:bg-violet/5">{option.label}<ArrowRight size={16} className="float-right text-violet" /></button>)}</div>
              </> : <>
                <div className="text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100 text-green-700"><Check size={26} /></span><h3 className="mt-5 font-display text-2xl font-extrabold">Your strongest matches</h3><p className="mt-2 text-sm text-slate-500">Based on your board, area and budget preferences.</p></div>
                <div className="mt-7 grid gap-3">{quizMatches.map((school) => <div key={school._id} className="flex items-center justify-between rounded-xl border p-4"><div><strong>{school.name}</strong><p className="mt-1 text-xs text-slate-500">{school.board} · {school.location} · {school.fees}</p></div><button onClick={() => setSelected(school)} className="text-sm font-bold text-violet">View</button></div>)}</div>
                <button onClick={resetQuiz} className="mt-6 w-full rounded-xl border py-3 font-bold">Retake quiz</button>
              </>}
            </div>
          </div>
        </section>

        <section id="guides" className="mx-auto my-24 max-w-7xl px-5">
          <div className="grid items-center gap-10 rounded-3xl bg-violet px-8 py-14 text-white md:grid-cols-2 md:px-14"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-violet-100">Parents' guide</p><h2 className="mt-4 font-display text-4xl font-extrabold">Choosing a school shouldn't feel overwhelming.</h2><p className="mt-5 text-violet-100">Get a practical, no-pressure guide to evaluating schools and asking the right questions.</p><button onClick={() => setModal("recommend")} className="mt-7 rounded-xl bg-white px-5 py-3 font-bold text-violet">Get AI recommendations</button></div><div className="rounded-2xl bg-[#fffaf2] p-8 text-ink shadow-2xl"><span className="rounded bg-coral/10 px-2 py-1 text-[10px] font-bold text-coral">FREE GUIDE</span><h3 className="mt-8 font-display text-2xl font-extrabold">The thoughtful parent's school checklist</h3><p className="mt-3 text-sm text-slate-500">12 essential questions for your school visits.</p><button onClick={() => notify("Checklist downloaded")} className="mt-6 w-full rounded-lg border py-3 font-bold text-violet">Download checklist</button></div></div>
        </section>

        <section className="mx-auto mb-24 max-w-7xl px-5"><div className="flex flex-col items-start justify-between gap-6 rounded-2xl border bg-white p-8 md:flex-row md:items-center"><div><h2 className="font-display text-3xl font-extrabold">Want expert guidance?</h2><p className="mt-2 text-slate-500">Unlock a personalised shortlist and a 30-minute consultation.</p></div><button onClick={() => setModal("payment")} className="rounded-xl bg-violet px-6 py-3 font-bold text-white">Book for ₹499</button></div></section>
      </main>

      <footer className="border-t bg-slate-100 px-5 py-10"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row"><p className="font-display font-extrabold">SchoolScout Mumbai</p><p className="text-sm text-slate-500">Built for Mumbai families. 2026.</p></div></footer>

      {selected && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 p-4" onClick={() => setSelected(null)}><article onClick={(event) => event.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white"><div className="relative h-64"><img src={selected.image} alt="" className="h-full w-full object-cover" /><button onClick={() => setSelected(null)} className="absolute right-4 top-4 rounded-full bg-white p-2"><X size={18} /></button><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 p-6 pt-20 text-white"><h2 className="font-display text-2xl font-extrabold">{selected.name}</h2><p className="text-sm">{selected.location}, Mumbai</p></div></div><div className="p-6"><p className="leading-relaxed text-slate-600">{selected.description}</p><div className="mt-5 flex flex-wrap gap-2">{selected.features.map((feature) => <span key={feature} className="rounded-full bg-violet/10 px-3 py-1 text-xs font-semibold text-violet"><Check size={12} className="mr-1 inline" />{feature}</span>)}</div><button onClick={() => { toggleFavorite(selected._id); notify("Favourites updated"); }} className="mt-6 w-full rounded-xl bg-violet py-3 font-bold text-white">Save to favourites</button></div></article></div>}

      {modal && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 p-4" onClick={() => setModal(null)}><div onClick={(event) => event.stopPropagation()} className="w-full max-w-lg rounded-2xl bg-white p-7"><button onClick={() => setModal(null)} className="float-right rounded-full p-2 hover:bg-slate-100"><X size={18} /></button>
        {modal === "auth" && <><h2 className="font-display text-2xl font-extrabold">{authMode === "login" ? "Welcome back" : "Create your account"}</h2><p className="mt-2 text-sm text-slate-500">Save favourites and receive personalised recommendations.</p><form onSubmit={handleAuth} className="mt-6 grid gap-4">{authMode === "register" && <input name="name" required placeholder="Full name" className="rounded-lg border px-4 py-3" />}<input name="email" type="email" required placeholder="Email address" className="rounded-lg border px-4 py-3" /><input name="password" type="password" required minLength={8} placeholder="Password" className="rounded-lg border px-4 py-3" /><button className="rounded-lg bg-violet py-3 font-bold text-white">{authMode === "login" ? "Sign in" : "Create account"}</button></form><button onClick={() => setAuthMode(authMode === "login" ? "register" : "login")} className="mt-4 text-sm font-semibold text-violet">{authMode === "login" ? "New here? Create an account" : "Already have an account? Sign in"}</button></>}
        {modal === "recommend" && <><h2 className="font-display text-2xl font-extrabold">AI school match</h2><p className="mt-2 text-sm text-slate-500">Tell us what matters. Our Python ML service ranks the best fits.</p><form onSubmit={handleRecommendations} className="mt-6 grid gap-4"><select name="board" className="rounded-lg border px-4 py-3"><option value="">Any board</option><option>CBSE</option><option>ICSE</option><option>IB</option><option>IGCSE</option><option>SSC</option></select><select name="region" className="rounded-lg border px-4 py-3"><option value="">Any area</option><option>South Mumbai</option><option>Western Suburbs</option><option>Eastern Suburbs</option><option>Navi Mumbai</option><option>Thane</option></select><select name="budget" className="rounded-lg border px-4 py-3"><option value="600000">Any budget</option><option value="100000">Under ₹1 lakh</option><option value="300000">Under ₹3 lakh</option><option value="500000">Under ₹5 lakh</option></select><button disabled={loading} className="rounded-lg bg-violet py-3 font-bold text-white">{loading ? "Matching..." : "Find my matches"}</button></form>{recommendations.length > 0 && <div className="mt-5 grid gap-2">{recommendations.slice(0, 3).map((item) => <div key={item.school._id} className="rounded-lg bg-violet/5 p-3"><strong>{item.school.name}</strong><p className="text-xs text-slate-500">{Math.round(item.score * 100)}% match · {item.reasons.join(", ")}</p></div>)}</div>}</>}
        {modal === "payment" && <><h2 className="font-display text-2xl font-extrabold">Book expert guidance</h2><p className="mt-3 text-slate-600">A 30-minute consultation with a personalised shortlist for <strong>₹499</strong>.</p><ul className="my-6 grid gap-3 text-sm">{["Personalised recommendations", "Admission and fee guidance", "One-on-one parent call"].map((item) => <li key={item}><Check size={16} className="mr-2 inline text-green-600" />{item}</li>)}</ul><button onClick={handlePayment} className="w-full rounded-lg bg-violet py-3 font-bold text-white">Continue to secure payment</button><p className="mt-3 text-center text-[10px] text-slate-400">Powered by Razorpay</p></>}
      </div></div>}
      {toast && <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white shadow-xl">{toast}</div>}
      <button onClick={() => setChatOpen(!chatOpen)} className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-violet text-white shadow-2xl" aria-label="Open Scout AI chat">{chatOpen ? <X /> : <MessageCircle />}</button>
      {chatOpen && <div className="fixed bottom-24 right-6 z-40 w-[calc(100%-3rem)] max-w-sm overflow-hidden rounded-2xl border bg-white shadow-2xl"><div className="flex items-center gap-3 bg-violet px-4 py-4 text-white"><Bot size={20} /><strong>Scout AI</strong></div><div className="h-64 overflow-y-auto p-4">{chatMessages.map((message, index) => <p key={`${message.role}-${index}`} className={`mb-2 max-w-[85%] rounded-xl px-3 py-2 text-xs ${message.role === "user" ? "ml-auto bg-violet text-white" : "bg-slate-100"}`}>{message.text}</p>)}</div><form onSubmit={handleChat} className="flex gap-2 border-t p-3"><input value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder="Ask Scout AI..." className="min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm outline-none" /><button aria-label="Send message" className="rounded-lg bg-violet p-2 text-white"><Send size={16} /></button></form></div>}
    </div>
  );
}

export default App;
