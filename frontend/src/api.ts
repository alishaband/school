import axios from "axios";
import type { AuthUser, Recommendation, School } from "./types";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "/api", timeout: 10000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("schoolscout_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function fetchSchools(): Promise<School[]> {
  const { data } = await api.get<{ schools: School[] }>("/schools");
  return data.schools;
}

export async function login(email: string, password: string): Promise<{ user: AuthUser; token: string }> {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
}

export async function register(name: string, email: string, password: string): Promise<{ user: AuthUser; token: string }> {
  const { data } = await api.post("/auth/register", { name, email, password });
  return data;
}

export async function recommend(preferences: Record<string, string>): Promise<Recommendation[]> {
  const { data } = await api.post<{ recommendations: Recommendation[] }>("/recommendations", preferences);
  return data.recommendations;
}

export async function createPaymentOrder(amount: number): Promise<{ orderId: string; keyId: string }> {
  const { data } = await api.post("/payments/order", { amount });
  return data;
}
