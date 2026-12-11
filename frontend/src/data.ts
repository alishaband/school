import type { School } from "./types";

const daySchools: School[] = [
  ["Jamnabai Narsee International School", "Vile Parle", "Western Suburbs", "IB", "Nursery–12", 4.8, "₹5–7L", 500000, "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80", true, "1971", "2,000+", "Global learning", "A leading international school known for inquiry-led learning, arts and strong university pathways.", ["IB Diploma", "Robotics lab", "Performing arts", "Sports academy", "Counselling"]],
  ["The Cathedral & John Connon School", "Fort", "South Mumbai", "ICSE", "KG–12", 4.7, "₹1–2L", 100000, "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80", true, "1860", "3,000+", "Academic legacy", "A historic institution with rigorous academics, broad co-curricular programmes and values-led culture.", ["ICSE", "Debating", "Music", "Community service", "Competitive sports"]],
  ["Dhirubhai Ambani International School", "Bandra East", "Western Suburbs", "IB", "KG–12", 4.9, "₹6–8L", 600000, "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80", true, "2003", "1,200+", "Future-ready", "A premium international campus focused on innovation, individual growth and exceptional outcomes.", ["IB", "Innovation studio", "Global exchanges", "Wellness", "Elite sports"]],
  ["Bombay Scottish School", "Mahim", "Western Suburbs", "ICSE", "KG–12", 4.7, "₹80K–1.5L", 80000, "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80", false, "1847", "3,500+", "Balanced excellence", "A respected ICSE school balancing strong academics with sports, arts and a supportive community.", ["ICSE", "Science labs", "Drama", "Athletics", "Student councils"]],
  ["Rustomjee Cambridge International School", "Dahisar", "Western Suburbs", "IGCSE", "Nursery–12", 4.6, "₹3–5L", 300000, "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80", false, "1997", "1,600+", "Cambridge pathway", "An internationally oriented campus that encourages independent thinking and creative exploration.", ["Cambridge", "STEAM", "Art studio", "Outdoor learning", "Career guidance"]],
  ["Ryan International School", "Goregaon", "Western Suburbs", "CBSE", "Nursery–12", 4.4, "₹70K–1.2L", 70000, "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=900&q=80", false, "1976", "2,500+", "Holistic growth", "A well-rounded CBSE school with broad co-curricular choices and confidence-building programmes.", ["CBSE", "Olympiad prep", "Dance", "Football", "Digital classroom"]],
  ["Podar International School", "Santacruz", "Western Suburbs", "CBSE", "Nursery–12", 4.5, "₹1–2L", 100000, "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=900&q=80", false, "1927", "2,800+", "Modern CBSE", "A contemporary CBSE campus combining conceptual learning with technology and expression.", ["CBSE", "Coding", "Language clubs", "Sports", "Wellness sessions"]],
  ["Greenlawns High School", "Breach Candy", "South Mumbai", "ICSE", "KG–10", 4.6, "₹80K–1.5L", 80000, "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=900&q=80", false, "1962", "1,400+", "Nurturing academics", "A close-knit school celebrated for attentive teaching and all-round development.", ["ICSE", "Libraries", "Art & craft", "Sports", "Mentoring"]],
  ["Billabong High International School", "Malad", "Western Suburbs", "IGCSE", "Nursery–12", 4.5, "₹2–4L", 200000, "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=900&q=80", false, "2003", "1,900+", "Creative learning", "A learner-friendly international school where project-based work builds curiosity and confidence.", ["IGCSE", "Maker space", "Performing arts", "Design thinking", "Sports"]],
  ["NES International School", "Mulund", "Eastern Suburbs", "IB", "Nursery–12", 4.4, "₹2–4L", 200000, "https://images.unsplash.com/photo-1600195077077-7c815f540a3d?auto=format&fit=crop&w=900&q=80", false, "2007", "1,500+", "Inclusive IB", "An inclusive international campus with a strong emphasis on inquiry and community awareness.", ["IB PYP/MYP", "Global citizenship", "Science", "Music", "Football"]],
  ["DAV Public School", "New Panvel", "Navi Mumbai", "CBSE", "Nursery–12", 4.5, "₹50K–90K", 50000, "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80", false, "1988", "2,200+", "Values & academics", "A value-led CBSE school offering strong academics, discipline and a wide range of activities.", ["CBSE", "Yoga", "Robotics", "Sports", "Cultural clubs"]],
  ["Ryan International School Navi Mumbai", "Navi Mumbai", "Navi Mumbai", "CBSE", "Nursery–12", 4.3, "₹60K–1L", 60000, "https://images.unsplash.com/photo-1497633762265-9d179a105e6c?auto=format&fit=crop&w=900&q=80", false, "1992", "2,000+", "Engaging classrooms", "A progressive CBSE option with technology-enabled learning and active student participation.", ["CBSE", "Smart classrooms", "Arts", "Basketball", "Leadership"]],
  ["Smt. Sulochanadevi Singhania School", "Thane", "Thane", "ICSE", "KG–12", 4.7, "₹70K–1.5L", 70000, "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=900&q=80", true, "1969", "6,000+", "Exceptional outcomes", "A high-performing ICSE school recognised for academic rigour, discipline and exceptional facilities.", ["ICSE", "Olympiads", "Auditorium", "Swimming", "Career counselling"]],
  ["EuroSchool", "Thane", "Thane", "CBSE", "Nursery–12", 4.4, "₹1–2L", 100000, "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80", false, "2005", "1,700+", "Experiential learning", "A learner-focused school using hands-on projects and personalised attention to build confidence.", ["CBSE", "Experiential labs", "Visual arts", "Sports", "Student wellbeing"]],
  ["Swami Vivekanand International School", "Borivali", "Western Suburbs", "SSC", "KG–10", 4.6, "₹30K–60K", 30000, "https://images.unsplash.com/photo-1570610159825-ec5e1b8f3c80?auto=format&fit=crop&w=900&q=80", false, "1999", "2,400+", "Community-focused", "A trusted SSC school offering a supportive environment and strong foundations in academics.", ["SSC", "Science labs", "Yoga", "Sports", "Parent connect"]]
].map((entry, index) => {
  const [name, location, region, board, grades, rating, fees, feeValue, image, featured, established, students, accent, description, features] = entry;
  return { _id: String(index + 1), name, location, region, schoolType: "Day School", board, grades, rating, fees, feeValue, image, featured, established, students, accent, description, features } as School;
});

const additionalSchools: School[] = [
  {
    _id: "16", name: "Mumbai Residential Academy", location: "Karjat", region: "Maharashtra", schoolType: "Boarding School",
    board: "CBSE", grades: "Class 4–12", rating: 4.6, fees: "₹3–5L", feeValue: 300000,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    featured: true, established: "2008", students: "850+", accent: "Residential learning",
    description: "A residential campus combining structured academics, pastoral care and outdoor learning.",
    features: ["Residential campus", "CBSE", "Sports", "Mentoring", "Weekend activities"]
  },
  {
    _id: "17", name: "Western Coast Boarding School", location: "Panvel", region: "Navi Mumbai", schoolType: "Boarding School",
    board: "ICSE", grades: "Class 5–12", rating: 4.5, fees: "₹4–6L", feeValue: 400000,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "2012", students: "650+", accent: "Whole-child boarding",
    description: "A supportive boarding environment focused on academics, independence and balanced wellbeing.",
    features: ["ICSE", "Hostel", "Adventure learning", "Counselling", "Performing arts"]
  },
  {
    _id: "18", name: "Harbour International Residential School", location: "Lonavala", region: "Maharashtra", schoolType: "Boarding School",
    board: "IB", grades: "Class 6–12", rating: 4.7, fees: "₹6–8L", feeValue: 600000,
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80",
    featured: true, established: "2015", students: "500+", accent: "Global residential",
    description: "An international residential programme built around inquiry, leadership and community living.",
    features: ["IB", "Residential life", "Leadership", "Global citizenship", "Outdoor education"]
  },
  {
    _id: "19", name: "Mumbai Online Academy", location: "Online", region: "Mumbai", schoolType: "Online School",
    board: "CBSE", grades: "Nursery–12", rating: 4.5, fees: "₹30K–90K", feeValue: 30000,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    featured: true, established: "2020", students: "1,200+", accent: "Live online learning",
    description: "A live online CBSE programme with small classes, recorded lessons and parent progress reports.",
    features: ["Live classes", "CBSE", "Recorded lessons", "Tutor support", "Parent dashboard"]
  },
  {
    _id: "20", name: "Virtual International School Mumbai", location: "Online", region: "Mumbai", schoolType: "Online School",
    board: "IGCSE", grades: "Class 1–12", rating: 4.6, fees: "₹1–3L", feeValue: 100000,
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=900&q=80",
    featured: false, established: "2019", students: "900+", accent: "International online",
    description: "A flexible international online school with live seminars, project-based learning and global peers.",
    features: ["IGCSE", "Live seminars", "Project learning", "Global community", "Academic coaching"]
  },
];

export const schools: School[] = [
  ...daySchools,
  ...additionalSchools
];
