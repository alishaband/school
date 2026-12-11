import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Bot, BookOpen, Building2, Check, ExternalLink, GraduationCap, Heart, Laptop, Landmark, Menu, MessageCircle, Search, ShieldCheck, Sparkles, Star, Users, X, Zap } from "lucide-react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import { createPaymentOrder, fetchSchools, login, recommend, register } from "./api";
import { schools as fallbackSchools } from "./data";
import type { AuthUser, Recommendation, School } from "./types";

type ModalState = "auth" | "recommend" | "payment" | null;

type QuizKind = "stream" | "eligibility" | "board";

function schoolImageFallback(name: string): string {
  const initials = name.split(" ").slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="520"><rect width="900" height="520" fill="#eaf2fb"/><circle cx="450" cy="210" r="88" fill="#1978cd"/><text x="450" y="235" text-anchor="middle" font-family="Arial" font-size="68" font-weight="700" fill="#fff">${initials}</text><text x="450" y="360" text-anchor="middle" font-family="Arial" font-size="28" fill="#17366b">${name}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function schoolWebsite(name: string): string {
  return `https://www.google.com/search?q=${encodeURIComponent(`${name} Mumbai official website`)}`;
}

const assistantQuestions = [
  {
    question: "Which board would you prefer?",
    options: [
      { label: "CBSE", value: "CBSE" },
      { label: "ICSE", value: "ICSE" },
      { label: "IB", value: "IB" },
      { label: "Any board", value: "" }
    ]
  },
  {
    question: "Which Mumbai area works best?",
    options: [
      { label: "South Mumbai", value: "South Mumbai" },
      { label: "Western suburbs", value: "Western Suburbs" },
      { label: "Eastern suburbs", value: "Eastern Suburbs" },
      { label: "Navi Mumbai or Thane", value: "Navi Mumbai" },
      { label: "Any area", value: "" }
    ]
  },
  {
    question: "What is your annual fee range?",
    options: [
      { label: "Under ₹1 lakh", value: "100000" },
      { label: "Under ₹3 lakh", value: "300000" },
      { label: "Under ₹6 lakh", value: "600000" },
      { label: "Any budget", value: "1000000" }
    ]
  },
  {
    question: "What matters most to your child?",
    options: [
      { label: "Strong academics", value: "academics" },
      { label: "Sports and creativity", value: "sports arts" },
      { label: "Wellbeing and support", value: "wellbeing counselling" },
      { label: "A balanced experience", value: "balanced" }
    ]
  }
];

const quizQuestionSets: Record<QuizKind, typeof assistantQuestions> = {
  stream: [
    { question: "Which current class is your child in?", options: [{ label: "Class 6–8", value: "CBSE" }, { label: "Class 9–10", value: "ICSE" }, { label: "Class 11–12", value: "IB" }, { label: "Not sure", value: "" }] },
    { question: "Which Mumbai area should the school serve?", options: [{ label: "South Mumbai", value: "South Mumbai" }, { label: "Western suburbs", value: "Western Suburbs" }, { label: "Eastern suburbs", value: "Eastern Suburbs" }, { label: "Navi Mumbai or Thane", value: "Navi Mumbai" }, { label: "Any area", value: "" }] },
    { question: "What fee range feels comfortable?", options: [{ label: "Under ₹1 lakh", value: "100000" }, { label: "Under ₹3 lakh", value: "300000" }, { label: "Under ₹6 lakh", value: "600000" }, { label: "Any budget", value: "1000000" }] },
    { question: "Which direction interests your child?", options: [{ label: "Science and technology", value: "science robotics" }, { label: "Commerce and finance", value: "business finance" }, { label: "Arts and expression", value: "arts music" }, { label: "Sports and wellbeing", value: "sports wellbeing" }] }
  ],
  eligibility: [
    { question: "Which curriculum are you considering?", options: [{ label: "CBSE", value: "CBSE" }, { label: "ICSE", value: "ICSE" }, { label: "IB", value: "IB" }, { label: "Any board", value: "" }] },
    { question: "Where should the school be located?", options: [{ label: "South Mumbai", value: "South Mumbai" }, { label: "Western suburbs", value: "Western Suburbs" }, { label: "Eastern suburbs", value: "Eastern Suburbs" }, { label: "Navi Mumbai or Thane", value: "Navi Mumbai" }, { label: "Any area", value: "" }] },
    { question: "What is the annual fee range?", options: [{ label: "Under ₹1 lakh", value: "100000" }, { label: "Under ₹3 lakh", value: "300000" }, { label: "Under ₹6 lakh", value: "600000" }, { label: "Any budget", value: "1000000" }] },
    { question: "What support matters most?", options: [{ label: "Strong academics", value: "academics" }, { label: "Sports and creativity", value: "sports arts" }, { label: "Wellbeing and counselling", value: "wellbeing counselling" }, { label: "A balanced experience", value: "balanced" }] }
  ],
  board: [
    { question: "Which board are you exploring?", options: [{ label: "CBSE", value: "CBSE" }, { label: "ICSE", value: "ICSE" }, { label: "IB", value: "IB" }, { label: "Compare all", value: "" }] },
    { question: "Which Mumbai area works best?", options: [{ label: "South Mumbai", value: "South Mumbai" }, { label: "Western suburbs", value: "Western Suburbs" }, { label: "Eastern suburbs", value: "Eastern Suburbs" }, { label: "Navi Mumbai or Thane", value: "Navi Mumbai" }, { label: "Any area", value: "" }] },
    { question: "What is your fee range?", options: [{ label: "Under ₹1 lakh", value: "100000" }, { label: "Under ₹3 lakh", value: "300000" }, { label: "Under ₹6 lakh", value: "600000" }, { label: "Any budget", value: "1000000" }] },
    { question: "What should the board prioritise?", options: [{ label: "Exam readiness", value: "academics olympiad" }, { label: "Creative learning", value: "arts creative" }, { label: "Global pathways", value: "global international" }, { label: "A balanced approach", value: "balanced wellbeing" }] }
  ]
};

function PageHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-extrabold text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-violet text-white"><BookOpen size={20} /></span>
          School<span className="text-violet">Scout</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-ink md:flex">
          <Link to="/#schools">Explore schools</Link>
          <Link to="/#how">How it works</Link>
          <Link to="/#guides">Parent guides</Link>
        </nav>
        <Link to="/" className="rounded-md border border-violet px-4 py-2 text-sm font-bold text-violet hover:bg-violet hover:text-white">Back to home</Link>
      </div>
    </header>
  );
}

function QuizPage({ kind }: { kind: QuizKind }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [complete, setComplete] = useState(false);
  const questions = quizQuestionSets[kind];
  const titles: Record<QuizKind, { title: string; subtitle: string }> = {
    stream: { title: "Stream Selector", subtitle: "Find a learning path based on your child's interests and strengths." },
    eligibility: { title: "School Age Eligibility Checker", subtitle: "Check the right grade and admission readiness for your child." },
    board: { title: "Board Adviser", subtitle: "Compare CBSE, ICSE, IB and other boards for your priorities." }
  };
  const matches = useMemo(() => {
    const board = answers[0];
    const region = answers[1];
    const budget = Number(answers[2] || 1000000);
    const priority = answers[3]?.toLowerCase() || "";
    return fallbackSchools.filter((school) =>
      (!board || school.board === board) &&
      (!region || school.region === region || (region === "Navi Mumbai" && school.region === "Thane")) &&
      school.feeValue <= budget
    ).sort((a, b) => {
      const aText = `${a.description} ${a.features.join(" ")}`.toLowerCase();
      const bText = `${b.description} ${b.features.join(" ")}`.toLowerCase();
      const priorityWords = priority.split(" ").filter(Boolean);
      const aScore = priorityWords.some((word) => aText.includes(word)) ? 1 : 0;
      const bScore = priorityWords.some((word) => bText.includes(word)) ? 1 : 0;
      return bScore - aScore || b.rating - a.rating;
    });
  }, [answers]);

  const answer = (value: string) => {
    const nextAnswers = [...answers, value];
    setAnswers(nextAnswers);
    if (step === questions.length - 1) setComplete(true);
    else setStep((current) => current + 1);
  };

  const reset = () => {
    setAnswers([]);
    setStep(0);
    setComplete(false);
  };

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-ink">
      <PageHeader />
      <main>
        <section className="bg-[linear-gradient(110deg,#10263f,#17366b)] py-14 text-white">
          <div className="mx-auto max-w-5xl px-5">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#79c8ff]">Free personalised guide</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">{titles[kind].title}</h1>
            <p className="mt-4 max-w-2xl text-blue-100">{titles[kind].subtitle}</p>
          </div>
        </section>
        <section className="mx-auto max-w-5xl px-5 py-12">
          <div className="rounded-md border border-slate-200 bg-white p-6 shadow-lg md:p-10">
            {!complete ? <>
              <div className="flex items-center justify-between text-sm"><span className="font-bold text-violet">Question {step + 1} of {questions.length}</span><span className="text-slate-400">{Math.round(((step + 1) / questions.length) * 100)}% complete</span></div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-violet transition-all" style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div>
              <h2 className="mt-8 font-display text-2xl font-extrabold">{questions[step]?.question}</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">{questions[step]?.options.map((option) => <button key={option.label} onClick={() => answer(option.value)} className="rounded-md border px-5 py-4 text-left font-semibold hover:border-violet hover:bg-violet/5">{option.label}<ArrowRight size={16} className="float-right mt-0.5 text-violet" /></button>)}</div>
            </> : <>
              <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-violet">Your results</p><h2 className="mt-2 font-display text-3xl font-extrabold">{matches.length} schools match your answers</h2></div><button onClick={reset} className="text-sm font-bold text-violet">Retake quiz</button></div>
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{matches.map((school) => <article key={school._id} className="overflow-hidden rounded-md border border-slate-200 bg-white"><img src={school.image} alt={school.name} className="h-40 w-full object-cover" /><div className="p-4"><strong>{school.name}</strong><p className="mt-1 text-xs text-slate-500">{school.board} · {school.location}</p><div className="mt-3 flex items-end justify-between border-t pt-3"><span className="text-sm font-bold">{school.fees}</span><Link to="/#schools" className="text-sm font-bold text-violet">View schools</Link></div></div></article>)}</div>
            </>}
          </div>
        </section>
      </main>
    </div>
  );
}

function EligibilityPage() {
  const [birthDate, setBirthDate] = useState("");
  const [session, setSession] = useState("2027–28");
  const [schoolType, setSchoolType] = useState("Day");
  const [city, setCity] = useState("Mumbai");
  const [result, setResult] = useState<{ grade: string; age: number; cutoff: string } | null>(null);

  const calculate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!birthDate) return;
    const cutoffYear = session === "2026–27" ? 2026 : 2027;
    const cutoff = new Date(`${cutoffYear}-03-31`);
    const dob = new Date(`${birthDate}T00:00:00`);
    let age = cutoff.getFullYear() - dob.getFullYear();
    if (cutoff < new Date(cutoffYear, dob.getMonth(), dob.getDate())) age -= 1;
    const grade = age <= 3 ? "Nursery" : age === 4 ? "LKG" : age === 5 ? "UKG" : age <= 17 ? `Class ${age - 5}` : "Class 12";
    setResult({ grade, age, cutoff: `31 March ${cutoffYear}` });
  };

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-ink">
      <PageHeader />
      <main>
        <section className="bg-[#17366b] py-14 text-white">
          <div className="mx-auto max-w-6xl px-5"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#79c8ff]">Mumbai admission age calculator</p><h1 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">Check your child's eligible class</h1><p className="mt-4 max-w-2xl text-blue-100">Use the 31 March cutoff for the selected academic session.</p></div>
        </section>
        <section className="mx-auto max-w-6xl px-5 py-12">
          <form onSubmit={calculate} className="rounded-md border bg-white p-6 shadow-lg md:p-10">
            <p className="mb-6 text-center text-xs font-bold uppercase tracking-[.16em] text-violet">Child's academic profile</p>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-xs font-bold uppercase text-slate-500">Date of birth<input required type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} max={new Date().toISOString().slice(0, 10)} className="rounded-md border px-3 py-3 text-sm normal-case text-ink" /></label>
              <label className="grid gap-2 text-xs font-bold uppercase text-slate-500">Session<select value={session} onChange={(event) => setSession(event.target.value)} className="rounded-md border px-3 py-3 text-sm normal-case text-ink"><option>2026–27</option><option>2027–28</option></select></label>
              <label className="grid gap-2 text-xs font-bold uppercase text-slate-500">School type<select value={schoolType} onChange={(event) => setSchoolType(event.target.value)} className="rounded-md border px-3 py-3 text-sm normal-case text-ink"><option>Day</option><option>Boarding</option><option>Online</option></select></label>
              <label className="grid gap-2 text-xs font-bold uppercase text-slate-500">City<input value={city} onChange={(event) => setCity(event.target.value)} required className="rounded-md border px-3 py-3 text-sm normal-case text-ink" /></label>
            </div>
            <button type="submit" className="mt-6 w-full rounded-md bg-violet px-5 py-3 font-bold text-white">Generate eligibility roadmap</button>
            {result && <div className="mt-6 grid gap-4 rounded-md bg-blue-50 p-5 sm:grid-cols-3"><div><small className="text-[10px] uppercase text-slate-500">Eligible for</small><strong className="block text-2xl text-violet">{result.grade}</strong></div><div><small className="text-[10px] uppercase text-slate-500">Age on cutoff</small><strong className="block text-2xl">{result.age} years</strong></div><div><small className="text-[10px] uppercase text-slate-500">Cutoff</small><strong className="block text-lg">{result.cutoff}</strong></div><p className="sm:col-span-3 text-xs text-slate-500">{schoolType} school options in {city}. Confirm exact admission rules with each school.</p></div>}
          </form>
        </section>
      </main>
    </div>
  );
}

function App() {
  const navigate = useNavigate();
  const [schools, setSchools] = useState<School[]>(fallbackSchools);
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [board, setBoard] = useState("");
  const [schoolType, setSchoolType] = useState("");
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
  const [assistantStep, setAssistantStep] = useState(0);
  const [assistantAnswers, setAssistantAnswers] = useState<string[]>([]);
  const [assistantComplete, setAssistantComplete] = useState(false);
  const [showAllSchools, setShowAllSchools] = useState(false);
  const [quizKind, setQuizKind] = useState<QuizKind | null>(null);
  const [birthDate, setBirthDate] = useState("");
  const [eligibilityType, setEligibilityType] = useState("Day");
  const [eligibilityCity, setEligibilityCity] = useState("Mumbai");
  const [eligibilitySession, setEligibilitySession] = useState("2027–28");
  const [eligibilityResult, setEligibilityResult] = useState<{ grade: string; age: number; cutoff: string } | null>(null);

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
    (!board || school.board === board) &&
    (!schoolType || school.schoolType === schoolType)
  ), [schools, query, region, board, schoolType]);
  const visibleSchools = showAllSchools ? filtered : filtered.slice(0, 6);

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
    } catch (error) {
      notify(error instanceof Error ? error.message : "Unable to create or sign in to your account.");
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

  const openQuiz = (kind: QuizKind) => {
    setQuizKind(kind);
    navigate(`/${kind === "stream" ? "stream-selector" : kind === "eligibility" ? "age-eligibility" : "board-adviser"}`);
  };

  const activeQuestions = quizKind ? quizQuestionSets[quizKind] : assistantQuestions;

  const answerAssistant = (answer: string) => {
    const answers = [...assistantAnswers, answer];
    setAssistantAnswers(answers);
    if (assistantStep === activeQuestions.length - 1) {
      setAssistantComplete(true);
      return;
    }
    setAssistantStep((current) => current + 1);
  };

  const calculateEligibility = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!birthDate) return;
    const cutoffYear = eligibilitySession === "2026–27" ? 2026 : 2027;
    const cutoff = new Date(`${cutoffYear}-03-31`);
    const dob = new Date(`${birthDate}T00:00:00`);
    let age = cutoff.getFullYear() - dob.getFullYear();
    if (cutoff < new Date(cutoffYear, dob.getMonth(), dob.getDate())) age -= 1;
    const grade = age <= 3 ? "Nursery" : age === 4 ? "LKG" : age === 5 ? "UKG" : age <= 17 ? `Class ${age - 5}` : "Class 12";
    setEligibilityResult({ grade, age, cutoff: `31 March ${cutoffYear}` });
  };

  const resetAssistant = () => {
    setAssistantAnswers([]);
    setAssistantStep(0);
    setAssistantComplete(false);
  };

  const assistantMatches = useMemo(() => {
    const boardPreference = assistantAnswers[0];
    const regionPreference = assistantAnswers[1];
    const budgetPreference = Number(assistantAnswers[2] || 1000000);
    const priorityPreference = assistantAnswers[3]?.toLowerCase() || "";
    const priorityWords = priorityPreference.split(" ").filter(Boolean);
    const matches = fallbackSchools
      .filter((school) => (!boardPreference || school.board === boardPreference) &&
        (!regionPreference || school.region === regionPreference ||
          (regionPreference === "Navi Mumbai" && school.region === "Thane")) &&
        school.feeValue <= budgetPreference)
      .sort((a, b) => {
        const aText = `${a.description} ${a.features.join(" ")}`.toLowerCase();
        const bText = `${b.description} ${b.features.join(" ")}`.toLowerCase();
        const aPriority = priorityWords.some((word) => aText.includes(word)) ? 1 : 0;
        const bPriority = priorityWords.some((word) => bText.includes(word)) ? 1 : 0;
        return bPriority - aPriority || b.rating - a.rating;
      });
    return matches.length ? matches : fallbackSchools;
  }, [assistantAnswers]);

  const logout = () => {
    localStorage.removeItem("schoolscout_token");
    localStorage.removeItem("schoolscout_user");
    setUser(null);
  };

  return (
    <Routes>
      <Route path="/" element={<div className="min-h-screen bg-cream text-ink">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#17366b] text-white shadow-md">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2 font-display text-xl font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-white text-violet"><BookOpen size={20} /></span>
            School<span className="text-[#7fc7ff]">Scout</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold lg:flex">
            <a href="#schools">Explore schools</a><a href="#how">How it works</a><a href="#guides">Parent guides</a>
          </nav>
          <label className="hidden w-full max-w-xs items-center gap-2 rounded-md bg-white px-3 text-slate-500 md:flex">
            <Search size={16} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 py-2 text-sm text-ink outline-none" placeholder="Search school or location" />
          </label>
          <div className="hidden items-center gap-3 lg:flex">
            <button className="relative grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-white/10" aria-label="Saved schools">
              <Heart size={18} /><span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#f59e0b] px-1 text-[10px] font-bold text-white">{favorites.length}</span>
            </button>
            {user ?             <button onClick={logout} className="rounded-md border border-white/40 px-4 py-2 text-sm font-bold">Hi, {user.name}</button> :
            <button onClick={() => setModal("auth")} className="rounded-md border border-white px-5 py-2.5 text-sm font-bold text-white hover:bg-white hover:text-[#17366b]">Sign in</button>}
          </div>
          <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="grid gap-4 border-t border-white/10 bg-[#17366b] px-5 py-5 font-semibold lg:hidden"><label className="flex items-center gap-2 rounded-md bg-white px-3 text-slate-500"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 py-2 text-sm text-ink outline-none" placeholder="Search school or location" /></label><a href="#schools">Explore schools</a><a href="#how">How it works</a><a href="#guides">Parent guides</a><button onClick={() => setModal("auth")} className="rounded-md bg-white px-4 py-3 text-[#17366b]">Sign in</button></nav>}
      </header>

      <main>
        <section className="relative overflow-hidden bg-[linear-gradient(110deg,#10263f_0%,#17366b_58%,#1978cd_100%)] text-white">
          <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[#79c8ff]"><span className="h-0.5 w-6 bg-[#79c8ff]" />Mumbai school search, simplified</div>
              <h1 className="max-w-2xl font-display text-5xl font-extrabold leading-[1.05] tracking-[-.055em] md:text-7xl">Find the right school for your child.</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100">Search, compare and shortlist 20 trusted Mumbai schools with free expert guidance.</p>
              <form onSubmit={(event) => { event.preventDefault(); document.getElementById("schools")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-8 flex max-w-2xl flex-col gap-2 rounded-md bg-white p-2 shadow-2xl sm:flex-row">
                <label className="flex flex-1 items-center gap-3 px-3 text-slate-500"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 py-3 text-ink outline-none" placeholder="School, locality or board" /></label>
                <select value={region} onChange={(event) => setRegion(event.target.value)} className="rounded-md border-0 bg-slate-50 px-3 py-3 text-ink outline-none"><option value="">All Mumbai</option>{["South Mumbai", "Western Suburbs", "Eastern Suburbs", "Navi Mumbai", "Thane"].map((item) => <option key={item}>{item}</option>)}</select>
                <button className="rounded-md bg-[#f59e0b] px-6 py-3 font-bold text-white hover:bg-[#d97706]">Search schools</button>
              </form>
              <button onClick={() => setChatOpen(true)} className="mt-5 flex items-center gap-2 text-sm font-bold text-[#79c8ff]"><Sparkles size={17} /> Get AI-powered recommendations <ArrowRight size={15} /></button>
            </div>
            <div className="relative hidden lg:block">
              <img className="h-[470px] w-full rounded-md object-cover shadow-2xl ring-1 ring-white/20" src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85" alt="Students in a classroom" />
              <div className="absolute -left-8 top-14 rounded-md bg-white p-4 text-ink shadow-xl"><strong className="block text-sm">Compare schools</strong><span className="text-xs text-slate-500">Side-by-side insights</span></div>
              <div className="absolute -right-5 bottom-10 rounded-md bg-white p-4 text-ink shadow-xl"><strong className="block text-sm">Parent approved</strong><span className="text-xs text-slate-500">Real ratings and reviews</span></div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-5">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-violet">Browse your way</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">Explore schools by category</h2>
            <p className="mt-2 text-slate-500">Discover day, boarding and online schools across Mumbai.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                { title: "Day School", copy: "15 curated Mumbai schools", icon: Landmark, color: "bg-blue-50 text-violet", action: () => { setRegion(""); setBoard(""); setSchoolType("Day School"); document.getElementById("schools")?.scrollIntoView({ behavior: "smooth" }); } },
                { title: "Boarding School", copy: "3 residential campus options", icon: Building2, color: "bg-orange-50 text-orange-700", action: () => { setQuery(""); setRegion(""); setBoard(""); setSchoolType("Boarding School"); document.getElementById("schools")?.scrollIntoView({ behavior: "smooth" }); } },
                { title: "Online School", copy: "2 flexible digital options", icon: Laptop, color: "bg-green-50 text-green-700", action: () => { setQuery(""); setRegion(""); setBoard(""); setSchoolType("Online School"); document.getElementById("schools")?.scrollIntoView({ behavior: "smooth" }); } }
              ].map(({ title, copy, icon: Icon, color, action }) => <button key={title} onClick={action} className="group rounded-md border border-slate-200 bg-white p-6 text-left shadow-sm hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"><span className={`grid h-14 w-14 place-items-center rounded-md ${color}`}><Icon size={26} /></span><h3 className="mt-5 font-display text-xl font-extrabold">{title}</h3><p className="mt-1 text-sm text-slate-500">{copy}</p><span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-violet">Explore <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span></button>)}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-[#17366b] py-16 text-white">
          <div className="mx-auto max-w-7xl px-5">
            <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-[#79c8ff]">Mumbai admission age calculator</p>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight md:text-4xl">Check your child's eligible class instantly</h2>
                <p className="mt-4 text-sm leading-relaxed text-blue-100">Use the 31 March cutoff for the selected academic session. This guide helps parents plan the next admission step.</p>
                <div className="mt-6 flex flex-wrap gap-2 text-xs">{["About 2 minutes", "Instant eligibility", "Based on age cutoff"].map((item) => <span key={item} className="rounded-full border border-white/20 bg-white/10 px-3 py-2">{item}</span>)}</div>
              </div>
              <form onSubmit={calculateEligibility} className="rounded-md bg-white p-6 text-ink shadow-2xl">
                <p className="mb-5 text-center text-xs font-bold uppercase tracking-[.16em] text-violet">Child's academic profile</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-xs font-bold uppercase text-slate-500">Date of birth<input required type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} max={new Date().toISOString().slice(0, 10)} className="rounded-md border px-3 py-3 text-sm normal-case text-ink" /></label>
                  <label className="grid gap-2 text-xs font-bold uppercase text-slate-500">Session<select value={eligibilitySession} onChange={(event) => setEligibilitySession(event.target.value)} className="rounded-md border px-3 py-3 text-sm normal-case text-ink"><option>2026–27</option><option>2027–28</option></select></label>
                  <label className="grid gap-2 text-xs font-bold uppercase text-slate-500">School type<select value={eligibilityType} onChange={(event) => setEligibilityType(event.target.value)} className="rounded-md border px-3 py-3 text-sm normal-case text-ink"><option>Day</option><option>Boarding</option><option>Online</option></select></label>
                  <label className="grid gap-2 text-xs font-bold uppercase text-slate-500">City<input value={eligibilityCity} onChange={(event) => setEligibilityCity(event.target.value)} required className="rounded-md border px-3 py-3 text-sm normal-case text-ink" /></label>
                </div>
                <button type="submit" className="mt-5 w-full rounded-md bg-violet px-5 py-3 font-bold text-white">Generate eligibility roadmap</button>
                {eligibilityResult && <div className="mt-5 grid gap-3 rounded-md bg-blue-50 p-4 sm:grid-cols-3"><div><small className="text-[10px] uppercase text-slate-500">Eligible for</small><strong className="block text-lg text-violet">{eligibilityResult.grade}</strong></div><div><small className="text-[10px] uppercase text-slate-500">Age on cutoff</small><strong className="block text-lg">{eligibilityResult.age} years</strong></div><div><small className="text-[10px] uppercase text-slate-500">Cutoff</small><strong className="block text-sm">{eligibilityResult.cutoff}</strong></div><p className="sm:col-span-3 text-xs text-slate-500">{eligibilityType} school options in {eligibilityCity}. Confirm exact admission rules with each school.</p></div>}
              </form>
            </div>
          </div>
        </section>

        <section id="schools" className="mx-auto max-w-7xl px-5 py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div><p className="text-xs font-bold uppercase tracking-[.18em] text-violet">Explore Mumbai</p><h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight">Find schools near you</h2><p className="mt-2 text-slate-500">Compare trusted options for every kind of learner.</p></div>
            <button onClick={() => { setQuery(""); setRegion(""); setBoard(""); setSchoolType(""); }} className="text-sm font-bold text-violet">Clear filters</button>
          </div>
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2">{["", "CBSE", "ICSE", "IB", "IGCSE", "SSC"].map((item) => <button key={item} onClick={() => setBoard(item)} className={`whitespace-nowrap rounded-full border px-5 py-2 text-sm font-semibold ${board === item ? "border-violet bg-violet text-white" : "bg-white"}`}>{item || "All boards"}</button>)}</div>
          <p className="mb-5 text-sm text-slate-500"><strong className="text-ink">{filtered.length}</strong> schools found</p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleSchools.map((school) => (
              <article key={school._id} className="relative overflow-hidden rounded-md border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                <button onClick={() => setSelected(school)} className="relative block h-52 w-full" aria-label={`View ${school.name} details`}><img className="h-full w-full object-cover" src={school.image} alt={school.name} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = schoolImageFallback(school.name); }} /><span className="absolute left-3 top-3 rounded bg-violet px-2 py-1 text-[10px] font-bold uppercase text-white">{school.board}</span></button>
                <button onClick={() => toggleFavorite(school._id)} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white shadow" aria-label={`Save ${school.name}`}><Heart size={17} fill={favorites.includes(school._id) ? "#f59e0b" : "none"} className={favorites.includes(school._id) ? "text-coral" : ""} /></button>
                <div className="p-5"><div className="flex justify-between text-xs text-slate-500"><span>{school.location}</span><span className="font-bold text-amber-600"><Star size={12} className="inline fill-amber-400" /> {school.rating}</span></div><h3 className="mt-3 font-display text-lg font-extrabold">{school.name}</h3><p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">{school.description}</p><div className="mt-4 flex items-end justify-between border-t pt-4"><div><small className="text-[10px] uppercase text-slate-400">Annual fees</small><strong className="block text-sm">{school.fees}</strong></div><button onClick={() => setSelected(school)} className="text-sm font-bold text-violet">View details</button></div></div>
              </article>
            ))}
          </div>
          {filtered.length > 6 && <button onClick={() => setShowAllSchools((current) => !current)} className="mx-auto mt-8 block rounded-md border border-violet px-6 py-3 text-sm font-bold text-violet hover:bg-violet hover:text-white">{showAllSchools ? "Show fewer schools" : `View all ${filtered.length} schools`}</button>}
          {!filtered.length && <div className="rounded-2xl border bg-white py-16 text-center"><h3 className="font-display text-xl font-bold">No schools found</h3><p className="mt-2 text-slate-500">Try changing your filters.</p></div>}
        </section>

        <section id="how" className="bg-[#eef4fb] py-20">
          <div className="mx-auto max-w-7xl px-5"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-violet">Simple and stress-free</p><h2 className="mt-3 font-display text-4xl font-extrabold">Three steps to a better shortlist</h2></div><div className="mt-12 grid gap-5 md:grid-cols-3">{[["01", "Discover", "Search by location, board, grade and what matters to your family."], ["02", "Compare", "Review fees, curriculum, facilities and ratings side by side."], ["03", "Connect", "Save favourites and get practical guidance from an expert."]].map(([number, title, copy]) => <article key={number} className="relative rounded-2xl border border-violet/10 bg-white p-8"><span className="absolute right-6 top-4 font-display text-4xl font-extrabold text-violet/10">{number}</span><h3 className="font-display text-xl font-extrabold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-500">{copy}</p></article>)}</div></div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-violet">Simple admission support</p><h2 className="mt-2 font-display text-3xl font-extrabold md:text-4xl">Make your admission journey easier</h2><p className="mt-2 text-slate-500">Move from discovery to a confident decision with clear support.</p></div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                { title: "Discovery", copy: "Explore schools by location, board, grade and budget.", icon: Search, color: "bg-blue-50 text-violet", button: "Search now", action: () => document.getElementById("schools")?.scrollIntoView({ behavior: "smooth" }) },
                { title: "Comparison", copy: "Compare fees, facilities, curriculum and parent ratings.", icon: GraduationCap, color: "bg-green-50 text-green-700", button: "Compare schools", action: () => document.getElementById("schools")?.scrollIntoView({ behavior: "smooth" }) },
                { title: "Counselling", copy: "Get personalised guidance for your child's next step.", icon: Users, color: "bg-purple-50 text-purple-700", button: "Get free counselling", action: () => setModal("recommend") }
              ].map(({ title, copy, icon: Icon, color, button, action }) => <article key={title} className="rounded-md border border-slate-200 bg-white p-6 text-center shadow-sm"><span className={`mx-auto grid h-14 w-14 place-items-center rounded-md ${color}`}><Icon size={25} /></span><h3 className="mt-5 font-display text-xl font-extrabold">{title}</h3><p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-500">{copy}</p><button onClick={action} className="mt-5 rounded-md border border-violet px-5 py-2.5 text-sm font-bold text-violet hover:bg-violet hover:text-white">{button} <ArrowRight size={14} className="ml-1 inline" /></button></article>)}
            </div>
          </div>
        </section>

        <section className="bg-[#eef4fb] py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-violet">Quick guidance</p><h2 className="mt-2 font-display text-3xl font-extrabold md:text-4xl">Take our quiz: find the perfect path</h2><p className="mt-2 text-slate-500">Choose a short, no-sign-up guide for your child.</p></div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                { kind: "stream" as const, title: "Stream Selector", subtitle: "Class 6–12 · 4 questions", copy: "Discover a learning path based on interests, strengths and goals.", icon: Zap, color: "bg-blue-50 text-violet", button: "Start quiz", badge: "FOR STUDENTS" },
                { kind: "eligibility" as const, title: "School Age Eligibility Checker", subtitle: "Nursery to Class 12 · 4 questions", copy: "Check the right grade and admission readiness for your child.", icon: ShieldCheck, color: "bg-green-50 text-green-700", button: "Check eligibility", badge: "FOR PARENTS" },
                { kind: "board" as const, title: "Board Adviser", subtitle: "All classes · 4 questions", copy: "Compare CBSE, ICSE, IB and other boards for your priorities.", icon: Landmark, color: "bg-purple-50 text-purple-700", button: "Start quiz", badge: "FOR PARENTS" }
              ].map(({ kind, title, subtitle, copy, icon: Icon, color, button, badge }) => <article key={kind} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"><div className="flex items-start justify-between"><span className={`grid h-12 w-12 place-items-center rounded-md ${color}`}><Icon size={23} /></span><span className="rounded-full border border-violet/30 px-3 py-1 text-[10px] font-bold tracking-wider text-violet">{badge}</span></div><h3 className="mt-5 font-display text-xl font-extrabold">{title}</h3><p className="mt-1 text-xs text-slate-400">{subtitle}</p><p className="mt-4 min-h-16 text-sm leading-relaxed text-slate-500">{copy}</p><ul className="mt-4 grid gap-2 text-xs text-slate-600"><li className="flex items-center gap-2"><Check size={14} className="text-green-600" /> Personalised recommendations</li><li className="flex items-center gap-2"><Check size={14} className="text-green-600" /> No sign-up required</li></ul><button onClick={() => openQuiz(kind)} className="mt-6 w-full rounded-md bg-violet px-5 py-3 text-sm font-bold text-white hover:bg-[#135c9e]">{button} <ArrowRight size={14} className="ml-1 inline" /></button></article>)}
            </div>
          </div>
        </section>

        <section id="guides" className="mx-auto my-20 max-w-7xl px-5">
          <div className="rounded-md bg-[#17366b] px-6 py-8 text-white md:px-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div><p className="text-xs font-bold uppercase tracking-[.18em] text-blue-200">Explore Mumbai schools</p><h2 className="mt-2 font-display text-2xl font-extrabold md:text-3xl">Visit official school websites</h2><p className="mt-2 text-sm text-blue-100">Open the school’s official information and admissions page in a new tab.</p></div>
              <button onClick={() => setChatOpen(true)} className="shrink-0 rounded-md bg-[#f59e0b] px-5 py-3 text-sm font-bold text-white">Find my matches</button>
            </div>
            <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {fallbackSchools.map((school) => <a key={school._id} href={`https://www.google.com/search?q=${encodeURIComponent(school.name + " official website Mumbai")}`} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-md border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white hover:text-[#17366b]"><span className="truncate">{school.name}</span><ExternalLink size={14} className="ml-3 shrink-0" /></a>)}
            </div>
          </div>
        </section>

        <section className="mx-auto mb-24 max-w-7xl px-5"><div className="flex flex-col items-start justify-between gap-6 rounded-2xl border bg-white p-8 md:flex-row md:items-center"><div><h2 className="font-display text-3xl font-extrabold">Want expert guidance?</h2><p className="mt-2 text-slate-500">Unlock a personalised shortlist and a 30-minute consultation.</p></div><button onClick={() => setModal("payment")} className="rounded-xl bg-violet px-6 py-3 font-bold text-white">Book for ₹499</button></div></section>
      </main>

      <footer className="border-t bg-slate-100 px-5 py-10"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row"><p className="font-display font-extrabold">SchoolScout Mumbai</p><p className="text-sm text-slate-500">Built for Mumbai families. 2026.</p></div></footer>

      {selected && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 p-4" onClick={() => setSelected(null)}><article onClick={(event) => event.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white"><div className="relative h-64"><img src={selected.image} alt={selected.name} className="h-full w-full object-cover" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = schoolImageFallback(selected.name); }} /><button onClick={() => setSelected(null)} className="absolute right-4 top-4 rounded-full bg-white p-2"><X size={18} /></button><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 p-6 pt-20 text-white"><h2 className="font-display text-2xl font-extrabold">{selected.name}</h2><p className="text-sm">{selected.location}, Mumbai</p></div></div><div className="p-6"><p className="leading-relaxed text-slate-600">{selected.description}</p><div className="mt-5 flex flex-wrap gap-2">{selected.features.map((feature) => <span key={feature} className="rounded-full bg-violet/10 px-3 py-1 text-xs font-semibold text-violet"><Check size={12} className="mr-1 inline" />{feature}</span>)}</div><a href={schoolWebsite(selected.name)} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-violet py-3 font-bold text-violet hover:bg-violet hover:text-white">Visit school information <ExternalLink size={16} /></a><button onClick={() => { toggleFavorite(selected._id); notify("Favourites updated"); }} className="mt-3 w-full rounded-xl bg-violet py-3 font-bold text-white">Save to favourites</button></div></article></div>}

      {modal && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 p-4" onClick={() => setModal(null)}><div onClick={(event) => event.stopPropagation()} className="w-full max-w-lg rounded-2xl bg-white p-7"><button onClick={() => setModal(null)} className="float-right rounded-full p-2 hover:bg-slate-100"><X size={18} /></button>
        {modal === "auth" && <><h2 className="font-display text-2xl font-extrabold">{authMode === "login" ? "Welcome back" : "Create your account"}</h2><p className="mt-2 text-sm text-slate-500">Save favourites and receive personalised recommendations.</p><form onSubmit={handleAuth} className="mt-6 grid gap-4">{authMode === "register" && <input name="name" required placeholder="Full name" className="rounded-lg border px-4 py-3" />}<input name="email" type="email" required placeholder="Email address" className="rounded-lg border px-4 py-3" /><input name="password" type="password" required minLength={8} placeholder="Password" className="rounded-lg border px-4 py-3" /><button className="rounded-lg bg-violet py-3 font-bold text-white">{authMode === "login" ? "Sign in" : "Create account"}</button></form><button onClick={() => setAuthMode(authMode === "login" ? "register" : "login")} className="mt-4 text-sm font-semibold text-violet">{authMode === "login" ? "New here? Create an account" : "Already have an account? Sign in"}</button></>}
        {modal === "recommend" && <><h2 className="font-display text-2xl font-extrabold">AI school match</h2><p className="mt-2 text-sm text-slate-500">Tell us what matters. Our Python ML service ranks the best fits.</p><form onSubmit={handleRecommendations} className="mt-6 grid gap-4"><select name="board" className="rounded-lg border px-4 py-3"><option value="">Any board</option><option>CBSE</option><option>ICSE</option><option>IB</option><option>IGCSE</option><option>SSC</option></select><select name="region" className="rounded-lg border px-4 py-3"><option value="">Any area</option><option>South Mumbai</option><option>Western Suburbs</option><option>Eastern Suburbs</option><option>Navi Mumbai</option><option>Thane</option></select><select name="budget" className="rounded-lg border px-4 py-3"><option value="600000">Any budget</option><option value="100000">Under ₹1 lakh</option><option value="300000">Under ₹3 lakh</option><option value="500000">Under ₹5 lakh</option></select><button disabled={loading} className="rounded-lg bg-violet py-3 font-bold text-white">{loading ? "Matching..." : "Find my matches"}</button></form>{recommendations.length > 0 && <div className="mt-5 grid gap-2">{recommendations.slice(0, 3).map((item) => <div key={item.school._id} className="rounded-lg bg-violet/5 p-3"><strong>{item.school.name}</strong><p className="text-xs text-slate-500">{Math.round(item.score * 100)}% match · {item.reasons.join(", ")}</p></div>)}</div>}</>}
        {modal === "payment" && <><h2 className="font-display text-2xl font-extrabold">Book expert guidance</h2><p className="mt-3 text-slate-600">A 30-minute consultation with a personalised shortlist for <strong>₹499</strong>.</p><ul className="my-6 grid gap-3 text-sm">{["Personalised recommendations", "Admission and fee guidance", "One-on-one parent call"].map((item) => <li key={item}><Check size={16} className="mr-2 inline text-green-600" />{item}</li>)}</ul><button onClick={handlePayment} className="w-full rounded-lg bg-violet py-3 font-bold text-white">Continue to secure payment</button><p className="mt-3 text-center text-[10px] text-slate-400">Powered by Razorpay</p></>}
      </div></div>}
      {toast && <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white shadow-xl">{toast}</div>}
      <button onClick={() => setChatOpen(!chatOpen)} className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-violet text-white shadow-2xl" aria-label="Open Scout AI chat">{chatOpen ? <X /> : <MessageCircle />}</button>
      {chatOpen && <div className="fixed bottom-24 right-4 z-40 flex max-h-[78vh] w-[calc(100%-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border bg-white shadow-2xl sm:right-6">
        <div className="flex items-center gap-3 bg-violet px-4 py-4 text-white"><span className="grid h-9 w-9 place-items-center rounded-full bg-white/15"><Bot size={19} /></span><div><strong>{quizKind ? "School Quiz" : "Scout AI"}</strong><p className="text-xs text-violet-100">{quizKind ? "A quick personalised guide" : "Find your closest school matches"}</p></div></div>
        <div className="overflow-y-auto p-4">
          {!assistantComplete ? <>
            <div className="mb-4 flex items-center justify-between text-xs"><span className="font-bold text-violet">Question {assistantStep + 1} of {activeQuestions.length}</span><span className="text-slate-400">{Math.round(((assistantStep + 1) / activeQuestions.length) * 100)}%</span></div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-violet transition-all" style={{ width: `${((assistantStep + 1) / activeQuestions.length) * 100}%` }} /></div>
            <p className="mt-5 rounded-xl bg-slate-100 p-3 text-sm font-semibold">{activeQuestions[assistantStep]?.question}</p>
            <div className="mt-3 grid gap-2">{activeQuestions[assistantStep]?.options.map((option) => <button key={option.label} onClick={() => answerAssistant(option.value)} className="rounded-xl border px-3 py-2.5 text-left text-sm font-semibold hover:border-violet hover:bg-violet/5">{option.label}<ArrowRight size={14} className="float-right mt-0.5 text-violet" /></button>)}</div>
          </> : <>
            <div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-violet">Your matches</p><h3 className="mt-1 font-display text-lg font-extrabold">{assistantMatches.length} schools found</h3></div><button onClick={resetAssistant} className="text-xs font-bold text-violet">Start over</button></div>
            <div className="mt-4 grid gap-3">{assistantMatches.map((school) => <article key={school._id} className="overflow-hidden rounded-xl border bg-white"><img src={school.image} alt={school.name} className="h-28 w-full object-cover" /><div className="p-3"><div className="flex items-start justify-between gap-2"><div><strong className="text-sm">{school.name}</strong><p className="mt-1 text-[11px] text-slate-500">{school.board} · {school.location}</p></div><span className="text-xs font-bold text-amber-600">★ {school.rating}</span></div><div className="mt-3 flex items-end justify-between border-t pt-2"><span className="text-xs font-bold">{school.fees}</span><button onClick={() => setSelected(school)} className="text-xs font-bold text-violet">View details</button></div></div></article>)}</div>
          </>}
        </div>
      </div>}
      </div>} />
      <Route path="/stream-selector" element={<QuizPage kind="stream" />} />
      <Route path="/age-eligibility" element={<EligibilityPage />} />
      <Route path="/board-adviser" element={<QuizPage kind="board" />} />
    </Routes>
  );
}

export default App;
