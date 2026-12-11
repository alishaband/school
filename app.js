const schools = [
  {
    id: 1, name: "Jamnabai Narsee International School", location: "Vile Parle", region: "Western Suburbs",
    board: "IB", grades: "Nursery–12", rating: 4.8, fees: "₹5–7L", feeValue: 500000,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    featured: true, established: "1971", students: "2,000+", accent: "Global learning",
    description: "A leading international school known for inquiry-led learning, arts and strong university pathways.",
    features: ["IB Diploma", "Robotics lab", "Performing arts", "Sports academy", "Counselling"]
  },
  {
    id: 2, name: "The Cathedral & John Connon School", location: "Fort", region: "South Mumbai",
    board: "ICSE", grades: "KG–12", rating: 4.7, fees: "₹1–2L", feeValue: 100000,
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
    featured: true, established: "1860", students: "3,000+", accent: "Academic legacy",
    description: "A historic institution with rigorous academics, a broad co-curricular programme and a strong values-led culture.",
    features: ["ICSE", "Debating", "Music", "Community service", "Competitive sports"]
  },
  {
    id: 3, name: "Dhirubhai Ambani International School", location: "Bandra East", region: "Western Suburbs",
    board: "IB", grades: "KG–12", rating: 4.9, fees: "₹6–8L", feeValue: 600000,
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80",
    featured: true, established: "2003", students: "1,200+", accent: "Future-ready",
    description: "A premium international campus focused on innovation, individual growth and exceptional academic outcomes.",
    features: ["IB", "Innovation studio", "Global exchanges", "Wellness", "Elite sports"]
  },
  {
    id: 4, name: "Bombay Scottish School", location: "Mahim", region: "Western Suburbs",
    board: "ICSE", grades: "KG–12", rating: 4.7, fees: "₹80K–1.5L", feeValue: 80000,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "1847", students: "3,500+", accent: "Balanced excellence",
    description: "A respected ICSE school balancing strong academics with sports, arts and a supportive student community.",
    features: ["ICSE", "Science labs", "Drama", "Athletics", "Student councils"]
  },
  {
    id: 5, name: "Rustomjee Cambridge International School", location: "Dahisar", region: "Western Suburbs",
    board: "IGCSE", grades: "Nursery–12", rating: 4.6, fees: "₹3–5L", feeValue: 300000,
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "1997", students: "1,600+", accent: "Cambridge pathway",
    description: "An internationally oriented campus that encourages independent thinking and creative exploration.",
    features: ["Cambridge", "STEAM", "Art studio", "Outdoor learning", "Career guidance"]
  },
  {
    id: 6, name: "Ryan International School", location: "Goregaon", region: "Western Suburbs",
    board: "CBSE", grades: "Nursery–12", rating: 4.4, fees: "₹70K–1.2L", feeValue: 70000,
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "1976", students: "2,500+", accent: "Holistic growth",
    description: "A well-rounded CBSE school with broad co-curricular choices and an emphasis on confidence-building.",
    features: ["CBSE", "Olympiad prep", "Dance", "Football", "Digital classroom"]
  },
  {
    id: 7, name: "Podar International School", location: "Santacruz", region: "Western Suburbs",
    board: "CBSE", grades: "Nursery–12", rating: 4.5, fees: "₹1–2L", feeValue: 100000,
    image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "1927", students: "2,800+", accent: "Modern CBSE",
    description: "A contemporary CBSE campus combining conceptual learning with technology and expression.",
    features: ["CBSE", "Coding", "Language clubs", "Sports", "Wellness sessions"]
  },
  {
    id: 8, name: "Greenlawns High School", location: "Breach Candy", region: "South Mumbai",
    board: "ICSE", grades: "KG–10", rating: 4.6, fees: "₹80K–1.5L", feeValue: 80000,
    image: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "1962", students: "1,400+", accent: "Nurturing academics",
    description: "A close-knit school celebrated for attentive teaching and all-round development.",
    features: ["ICSE", "Libraries", "Art & craft", "Sports", "Mentoring"]
  },
  {
    id: 9, name: "Billabong High International School", location: "Malad", region: "Western Suburbs",
    board: "IGCSE", grades: "Nursery–12", rating: 4.5, fees: "₹2–4L", feeValue: 200000,
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "2003", students: "1,900+", accent: "Creative learning",
    description: "A learner-friendly international school where project-based work builds curiosity and confidence.",
    features: ["IGCSE", "Maker space", "Performing arts", "Design thinking", "Sports"]
  },
  {
    id: 10, name: "NES International School", location: "Mulund", region: "Eastern Suburbs",
    board: "IB", grades: "Nursery–12", rating: 4.4, fees: "₹2–4L", feeValue: 200000,
    image: "https://images.unsplash.com/photo-1600195077077-7c815f540a3d?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "2007", students: "1,500+", accent: "Inclusive IB",
    description: "An inclusive international campus with a strong emphasis on inquiry and community awareness.",
    features: ["IB PYP/MYP", "Global citizenship", "Science", "Music", "Football"]
  },
  {
    id: 11, name: "DAV Public School", location: "New Panvel", region: "Navi Mumbai",
    board: "CBSE", grades: "Nursery–12", rating: 4.5, fees: "₹50K–90K", feeValue: 50000,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "1988", students: "2,200+", accent: "Values & academics",
    description: "A value-led CBSE school offering strong academics, discipline and a wide range of activities.",
    features: ["CBSE", "Yoga", "Robotics", "Sports", "Cultural clubs"]
  },
  {
    id: 12, name: "Ryan International School", location: "Navi Mumbai", region: "Navi Mumbai",
    board: "CBSE", grades: "Nursery–12", rating: 4.3, fees: "₹60K–1L", feeValue: 60000,
    image: "https://images.unsplash.com/photo-1497633762265-9d179a105e6c?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "1992", students: "2,000+", accent: "Engaging classrooms",
    description: "A progressive CBSE option with technology-enabled learning and active student participation.",
    features: ["CBSE", "Smart classrooms", "Arts", "Basketball", "Leadership"]
  },
  {
    id: 13, name: "Smt. Sulochanadevi Singhania School", location: "Thane", region: "Thane",
    board: "ICSE", grades: "KG–12", rating: 4.7, fees: "₹70K–1.5L", feeValue: 70000,
    image: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=900&q=80",
    featured: true, established: "1969", students: "6,000+", accent: "Exceptional outcomes",
    description: "A high-performing ICSE school recognised for academic rigor, discipline and exceptional facilities.",
    features: ["ICSE", "Olympiads", "Auditorium", "Swimming", "Career counselling"]
  },
  {
    id: 14, name: "EuroSchool", location: "Thane", region: "Thane",
    board: "CBSE", grades: "Nursery–12", rating: 4.4, fees: "₹1–2L", feeValue: 100000,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "2005", students: "1,700+", accent: "Experiential learning",
    description: "A learner-focused school using hands-on projects and personalised attention to build confidence.",
    features: ["CBSE", "Experiential labs", "Visual arts", "Sports", "Student wellbeing"]
  },
  {
    id: 15, name: "Swami Vivekanand International School", location: "Borivali", region: "Western Suburbs",
    board: "SSC", grades: "KG–10", rating: 4.6, fees: "₹30K–60K", feeValue: 30000,
    image: "https://images.unsplash.com/photo-1570610159825-ec5e1b8f3c80?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "1999", students: "2,400+", accent: "Community-focused",
    description: "A trusted SSC school offering a supportive environment and strong foundations in academics.",
    features: ["SSC", "Science labs", "Yoga", "Sports", "Parent connect"]
  }
];

const state = {
  query: "",
  location: "",
  board: "",
  sort: "recommended",
  limit: 6,
  favorites: JSON.parse(localStorage.getItem("schoolScoutFavorites") || "[]"),
  view: "grid",
  favoritesOnly: false
};

const grid = document.querySelector("#schoolGrid");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");
const loadMore = document.querySelector("#loadMore");
const favoritesCount = document.querySelector("#favoritesCount");
const toast = document.querySelector("#toast");

function filteredSchools() {
  const query = state.query.toLowerCase();
  let items = schools.filter((school) => {
    const matchesQuery = !query || [school.name, school.location, school.region, school.board, school.accent]
      .some((field) => field.toLowerCase().includes(query));
    const matchesLocation = !state.location || school.region === state.location;
    const matchesBoard = !state.board || school.board === state.board;
    const matchesFavorites = !state.favoritesOnly || state.favorites.includes(school.id);
    return matchesQuery && matchesLocation && matchesBoard && matchesFavorites;
  });

  if (state.sort === "rating") items.sort((a, b) => b.rating - a.rating);
  if (state.sort === "fees") items.sort((a, b) => a.feeValue - b.feeValue);
  return items;
}

function schoolCard(school) {
  const saved = state.favorites.includes(school.id);
  return `
    <article class="school-card">
      <div class="card-image">
        <img src="${school.image}" alt="${school.name} campus" loading="lazy">
        <div class="card-badges">${school.featured ? '<span class="badge featured">Popular</span>' : ""}<span class="badge">${school.board}</span></div>
        <button class="favorite-button ${saved ? "saved" : ""}" data-favorite="${school.id}" aria-label="${saved ? "Remove from" : "Add to"} favorites">
          <svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
        </button>
      </div>
      <div class="card-body">
        <div class="card-topline"><span class="card-location">${school.location}</span><span class="rating"><span>★</span> ${school.rating}</span></div>
        <h3>${school.name}</h3>
        <p>${school.description}</p>
        <div class="card-details">
          <div><small>Board</small><strong>${school.board}</strong></div>
          <div><small>Grades</small><strong>${school.grades}</strong></div>
          <div><small>Est.</small><strong>${school.established}</strong></div>
        </div>
        <div class="card-actions">
          <div class="fee">Annual fees<strong>${school.fees}</strong></div>
          <button class="details-button" data-details="${school.id}">View details →</button>
        </div>
      </div>
    </article>`;
}

function render() {
  const items = filteredSchools();
  const visible = items.slice(0, state.limit);
  grid.innerHTML = visible.map(schoolCard).join("");
  grid.classList.toggle("list-view", state.view === "list");
  resultCount.textContent = items.length;
  emptyState.hidden = items.length !== 0;
  grid.hidden = items.length === 0;
  loadMore.hidden = items.length <= state.limit;
  favoritesCount.textContent = state.favorites.length;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function resetFilters() {
  state.query = "";
  state.location = "";
  state.board = "";
  state.favoritesOnly = false;
  state.limit = 6;
  document.querySelector("#searchInput").value = "";
  document.querySelector("#locationFilter").value = "";
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", !chip.dataset.board));
  render();
}

function openSchool(id) {
  const school = schools.find((item) => item.id === id);
  if (!school) return;
  const modal = document.querySelector("#schoolModal");
  document.querySelector("#schoolModalContent").innerHTML = `
    <div class="modal-hero">
      <img src="${school.image}" alt="${school.name} campus">
      <div class="modal-title"><h2>${school.name}</h2><p>⌖ ${school.location}, Mumbai · ${school.accent}</p></div>
    </div>
    <div class="modal-body">
      <div class="modal-facts">
        <div><small>Board</small><strong>${school.board}</strong></div>
        <div><small>Grades</small><strong>${school.grades}</strong></div>
        <div><small>Annual fees</small><strong>${school.fees}</strong></div>
        <div><small>Parent rating</small><strong>★ ${school.rating}</strong></div>
      </div>
      <h3>About the school</h3>
      <p>${school.description}</p>
      <h3>Highlights</h3>
      <ul class="feature-list">${school.features.map((feature) => `<li>✓ ${feature}</li>`).join("")}</ul>
      <div class="modal-action-row">
        <button class="secondary-button" data-modal-favorite="${school.id}">${state.favorites.includes(school.id) ? "Saved to favourites" : "Save to favourites"}</button>
        <button class="primary-button" data-open-consultation>Ask about this school</button>
      </div>
    </div>`;
  modal.showModal();
}

document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = document.querySelector("#searchInput").value.trim();
  state.location = document.querySelector("#locationFilter").value;
  state.favoritesOnly = false;
  state.limit = 6;
  render();
  document.querySelector("#schools").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.board = chip.dataset.board;
    state.favoritesOnly = false;
    state.limit = 6;
    document.querySelectorAll(".filter-chip").forEach((item) => item.classList.toggle("active", item === chip));
    render();
  });
});

document.querySelector("#sortSelect").addEventListener("change", (event) => {
  state.sort = event.target.value;
  render();
});

grid.addEventListener("click", (event) => {
  const favorite = event.target.closest("[data-favorite]");
  const details = event.target.closest("[data-details]");
  if (favorite) {
    const id = Number(favorite.dataset.favorite);
    const index = state.favorites.indexOf(id);
    if (index >= 0) {
      state.favorites.splice(index, 1);
      showToast("Removed from favourites");
    } else {
      state.favorites.push(id);
      showToast("Saved to favourites");
    }
    localStorage.setItem("schoolScoutFavorites", JSON.stringify(state.favorites));
    render();
  }
  if (details) openSchool(Number(details.dataset.details));
});

document.querySelector("#schoolModalContent").addEventListener("click", (event) => {
  const favorite = event.target.closest("[data-modal-favorite]");
  if (!favorite) return;
  const id = Number(favorite.dataset.modalFavorite);
  if (!state.favorites.includes(id)) {
    state.favorites.push(id);
    localStorage.setItem("schoolScoutFavorites", JSON.stringify(state.favorites));
    favorite.textContent = "Saved to favourites";
    favoritesCount.textContent = state.favorites.length;
    showToast("Saved to favourites");
  }
});

document.querySelector("#loadMore").addEventListener("click", () => {
  state.limit += 6;
  render();
});
document.querySelector("#clearFilters").addEventListener("click", resetFilters);
document.querySelector("#emptyClear").addEventListener("click", resetFilters);
document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    state.view = button.dataset.view;
    document.querySelectorAll("[data-view]").forEach((item) => item.classList.toggle("active", item === button));
    render();
  });
});

document.querySelector("#favoritesButton").addEventListener("click", () => {
  if (!state.favorites.length) {
    showToast("You haven’t saved any schools yet");
    return;
  }
  state.query = "";
  state.location = "";
  state.board = "";
  state.limit = 15;
  state.favoritesOnly = true;
  render();
  document.querySelector("#schools").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-location-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    state.location = link.dataset.locationLink;
    state.query = "";
    state.favoritesOnly = false;
    state.limit = 6;
    document.querySelector("#locationFilter").value = state.location;
    render();
    document.querySelector("#schools").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll("[data-open-consultation]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#schoolModal").close?.();
    document.querySelector("#consultationModal").showModal();
  });
});
document.querySelector("[data-close-modal]").addEventListener("click", () => document.querySelector("#schoolModal").close());
document.querySelector("[data-close-consultation]").addEventListener("click", () => document.querySelector("#consultationModal").close());
document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
});

document.querySelector("#consultationForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(event.target).get("name");
  document.querySelector("#consultationModal").close();
  event.target.reset();
  showToast(`Thanks, ${name}! We’ll be in touch shortly.`);
});

document.querySelector("#downloadGuide").addEventListener("click", () => {
  const guide = [
    "THE THOUGHTFUL PARENT'S SCHOOL CHECKLIST",
    "",
    "1. Does the school’s approach suit your child’s learning style?",
    "2. Is the commute sustainable for your family?",
    "3. What is included in the published fees?",
    "4. How does the school support wellbeing?",
    "5. How are teachers supported and retained?",
    "6. What does a typical school day look like?",
    "7. How does the school communicate with parents?",
    "8. What enrichment programmes are available?",
    "9. How are learning differences supported?",
    "10. What are the admission and withdrawal policies?",
    "11. Can you speak with current parents?",
    "12. Does your child feel comfortable on campus?",
    "",
    "SchoolScout Mumbai"
  ].join("\n");
  const url = URL.createObjectURL(new Blob([guide], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "SchoolScout-Parent-Checklist.txt";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Checklist downloaded");
});

document.querySelector("#menuButton").addEventListener("click", (event) => {
  const nav = document.querySelector("#mobileNav");
  const open = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("#mobileNav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#mobileNav").classList.remove("open");
    document.querySelector("#menuButton").setAttribute("aria-expanded", "false");
  });
});

render();
