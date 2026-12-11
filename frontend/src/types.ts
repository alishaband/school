export type School = {
  _id: string;
  name: string;
  location: string;
  region: string;
  schoolType: "Day School" | "Boarding School" | "Online School";
  board: string;
  grades: string;
  rating: number;
  fees: string;
  feeValue: number;
  image: string;
  featured: boolean;
  established: string;
  students: string;
  accent: string;
  description: string;
  features: string[];
};

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "parent" | "admin";
};

export type Recommendation = {
  school: School;
  score: number;
  reasons: string[];
};
