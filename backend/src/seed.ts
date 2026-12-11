import mongoose from "mongoose";
import { config } from "./config.js";
import { School } from "./models/School.js";

const seedSchools = [
  ["Jamnabai Narsee International School", "Vile Parle", "Western Suburbs", "IB", "Nursery–12", 4.8, "₹5–7L", 500000, "https://images.unsplash.com/photo-1562774053-701939374585", true, "1971", "2,000+", "Global learning", "A leading international school known for inquiry-led learning, arts and strong university pathways.", ["IB Diploma", "Robotics lab", "Performing arts", "Sports academy", "Counselling"]],
  ["The Cathedral & John Connon School", "Fort", "South Mumbai", "ICSE", "KG–12", 4.7, "₹1–2L", 100000, "https://images.unsplash.com/photo-1577896851231-70ef18881754", true, "1860", "3,000+", "Academic legacy", "A historic institution with rigorous academics and a strong values-led culture.", ["ICSE", "Debating", "Music", "Community service", "Competitive sports"]],
  ["Dhirubhai Ambani International School", "Bandra East", "Western Suburbs", "IB", "KG–12", 4.9, "₹6–8L", 600000, "https://images.unsplash.com/photo-1580582932707-520aed937b7b", true, "2003", "1,200+", "Future-ready", "A premium international campus focused on innovation and individual growth.", ["IB", "Innovation studio", "Global exchanges", "Wellness", "Elite sports"]],
  ["Bombay Scottish School", "Mahim", "Western Suburbs", "ICSE", "KG–12", 4.7, "₹80K–1.5L", 80000, "https://images.unsplash.com/photo-1523050854058-8df90110c9f1", false, "1847", "3,500+", "Balanced excellence", "A respected ICSE school balancing academics with sports and arts.", ["ICSE", "Science labs", "Drama", "Athletics", "Student councils"]],
  ["Rustomjee Cambridge International School", "Dahisar", "Western Suburbs", "IGCSE", "Nursery–12", 4.6, "₹3–5L", 300000, "https://images.unsplash.com/photo-1509062522246-3755977927d7", false, "1997", "1,600+", "Cambridge pathway", "An internationally oriented campus encouraging independent thinking.", ["Cambridge", "STEAM", "Art studio", "Outdoor learning", "Career guidance"]],
  ["Ryan International School", "Goregaon", "Western Suburbs", "CBSE", "Nursery–12", 4.4, "₹70K–1.2L", 70000, "https://images.unsplash.com/photo-1546410531-bb4caa6b424d", false, "1976", "2,500+", "Holistic growth", "A well-rounded CBSE school with broad co-curricular choices.", ["CBSE", "Olympiad prep", "Dance", "Football", "Digital classroom"]],
  ["Podar International School", "Santacruz", "Western Suburbs", "CBSE", "Nursery–12", 4.5, "₹1–2L", 100000, "https://images.unsplash.com/photo-1564981797816-1043664bf78d", false, "1927", "2,800+", "Modern CBSE", "A contemporary CBSE campus combining conceptual learning and technology.", ["CBSE", "Coding", "Language clubs", "Sports", "Wellness sessions"]],
  ["Greenlawns High School", "Breach Candy", "South Mumbai", "ICSE", "KG–10", 4.6, "₹80K–1.5L", 80000, "https://images.unsplash.com/photo-1576495199011-eb94736d05d6", false, "1962", "1,400+", "Nurturing academics", "A close-knit school celebrated for attentive teaching.", ["ICSE", "Libraries", "Art & craft", "Sports", "Mentoring"]],
  ["Billabong High International School", "Malad", "Western Suburbs", "IGCSE", "Nursery–12", 4.5, "₹2–4L", 200000, "https://images.unsplash.com/photo-1571260899304-425eee4c7efc", false, "2003", "1,900+", "Creative learning", "A learner-friendly school where project-based work builds confidence.", ["IGCSE", "Maker space", "Performing arts", "Design thinking", "Sports"]],
  ["NES International School", "Mulund", "Eastern Suburbs", "IB", "Nursery–12", 4.4, "₹2–4L", 200000, "https://images.unsplash.com/photo-1600195077077-7c815f540a3d", false, "2007", "1,500+", "Inclusive IB", "An inclusive international campus with strong inquiry learning.", ["IB PYP/MYP", "Global citizenship", "Science", "Music", "Football"]],
  ["DAV Public School", "New Panvel", "Navi Mumbai", "CBSE", "Nursery–12", 4.5, "₹50K–90K", 50000, "https://images.unsplash.com/photo-1562774053-701939374585", false, "1988", "2,200+", "Values & academics", "A value-led CBSE school offering strong academics and activities.", ["CBSE", "Yoga", "Robotics", "Sports", "Cultural clubs"]],
  ["Ryan International School Navi Mumbai", "Navi Mumbai", "Navi Mumbai", "CBSE", "Nursery–12", 4.3, "₹60K–1L", 60000, "https://images.unsplash.com/photo-1497633762265-9d179a105e6c", false, "1992", "2,000+", "Engaging classrooms", "A progressive CBSE option with technology-enabled learning.", ["CBSE", "Smart classrooms", "Arts", "Basketball", "Leadership"]],
  ["Smt. Sulochanadevi Singhania School", "Thane", "Thane", "ICSE", "KG–12", 4.7, "₹70K–1.5L", 70000, "https://images.unsplash.com/photo-1596495577886-d920f1fb7238", true, "1969", "6,000+", "Exceptional outcomes", "A high-performing ICSE school recognised for academic rigour.", ["ICSE", "Olympiads", "Auditorium", "Swimming", "Career counselling"]],
  ["EuroSchool", "Thane", "Thane", "CBSE", "Nursery–12", 4.4, "₹1–2L", 100000, "https://images.unsplash.com/photo-1503676260728-1c00da094a0b", false, "2005", "1,700+", "Experiential learning", "A learner-focused school using hands-on projects.", ["CBSE", "Experiential labs", "Visual arts", "Sports", "Student wellbeing"]],
  ["Swami Vivekanand International School", "Borivali", "Western Suburbs", "SSC", "KG–10", 4.6, "₹30K–60K", 30000, "https://images.unsplash.com/photo-1570610159825-ec5e1b8f3c80", false, "1999", "2,400+", "Community-focused", "A trusted SSC school offering a supportive environment.", ["SSC", "Science labs", "Yoga", "Sports", "Parent connect"]]
] as const;

const additionalSchools = [
  ["Mumbai Residential Academy", "Karjat", "Maharashtra", "Boarding School", "CBSE", "Class 4–12", 4.6, "₹3–5L", 300000, "https://images.unsplash.com/photo-1562774053-701939374585", true, "2008", "850+", "Residential learning", "A residential campus combining structured academics, pastoral care and outdoor learning.", ["Residential campus", "CBSE", "Sports", "Mentoring", "Weekend activities"]],
  ["Western Coast Boarding School", "Panvel", "Navi Mumbai", "Boarding School", "ICSE", "Class 5–12", 4.5, "₹4–6L", 400000, "https://images.unsplash.com/photo-1523050854058-8df90110c9f1", false, "2012", "650+", "Whole-child boarding", "A supportive boarding environment focused on academics, independence and balanced wellbeing.", ["ICSE", "Hostel", "Adventure learning", "Counselling", "Performing arts"]],
  ["Harbour International Residential School", "Lonavala", "Maharashtra", "Boarding School", "IB", "Class 6–12", 4.7, "₹6–8L", 600000, "https://images.unsplash.com/photo-1580582932707-520aed937b7b", true, "2015", "500+", "Global residential", "An international residential programme built around inquiry, leadership and community living.", ["IB", "Residential life", "Leadership", "Global citizenship", "Outdoor education"]],
  ["Mumbai Online Academy", "Online", "Mumbai", "Online School", "CBSE", "Nursery–12", 4.5, "₹30K–90K", 30000, "https://images.unsplash.com/photo-1503676260728-1c00da094a0b", true, "2020", "1,200+", "Live online learning", "A live online CBSE programme with small classes, recorded lessons and parent progress reports.", ["Live classes", "CBSE", "Recorded lessons", "Tutor support", "Parent dashboard"]],
  ["Virtual International School Mumbai", "Online", "Mumbai", "Online School", "IGCSE", "Class 1–12", 4.6, "₹1–3L", 100000, "https://images.unsplash.com/photo-1571260899304-425eee4c7efc", false, "2019", "900+", "International online", "A flexible international online school with live seminars, project-based learning and global peers.", ["IGCSE", "Live seminars", "Project learning", "Global community", "Academic coaching"]]
] as const;

async function seed() {
  await mongoose.connect(config.mongoUri);
  await School.deleteMany({});
  const existing = seedSchools.map((entry) => {
    const [name, location, region, board, grades, rating, fees, feeValue, image, featured, established, students, accent, description, features] = entry;
    return { name, location, region, schoolType: "Day School", board, grades, rating, fees, feeValue, image, featured, established, students, accent, description, features };
  });
  const additional = additionalSchools.map((entry) => {
    const [name, location, region, schoolType, board, grades, rating, fees, feeValue, image, featured, established, students, accent, description, features] = entry;
    return { name, location, region, schoolType, board, grades, rating, fees, feeValue, image, featured, established, students, accent, description, features };
  });
  await School.insertMany([...existing, ...additional]);
  console.log(`Seeded ${existing.length + additional.length} schools`);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
