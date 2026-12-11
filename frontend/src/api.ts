import axios from "axios";
import type { AuthUser, Recommendation, School } from "./types";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "/api", timeout: 10000 });
const localAccountsKey = "schoolscout_accounts";

type LocalAccount = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "parent";
};

async function hashPassword(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function localAccounts(): LocalAccount[] {
  return JSON.parse(localStorage.getItem(localAccountsKey) || "[]") as LocalAccount[];
}

function saveLocalAccounts(accounts: LocalAccount[]): void {
  localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
}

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
  const normalizedEmail = email.trim().toLowerCase();
  const account = localAccounts().find((item) => item.email === normalizedEmail);
  if (account && account.passwordHash === await hashPassword(password)) {
    return {
      token: `local-${account.id}`,
      user: { id: account.id, name: account.name, email: account.email, role: account.role }
    };
  }
  throw new Error("Invalid email or password");
}

export async function register(name: string, email: string, password: string): Promise<{ user: AuthUser; token: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = localAccounts();
  if (accounts.some((item) => item.email === normalizedEmail)) {
    throw new Error("An account already exists for this email");
  }
  const account: LocalAccount = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: await hashPassword(password),
    role: "parent"
  };
  saveLocalAccounts([...accounts, account]);
  return {
    token: `local-${account.id}`,
    user: { id: account.id, name: account.name, email: account.email, role: account.role }
  };
}

export async function recommend(preferences: Record<string, string>): Promise<Recommendation[]> {
  const { data } = await api.post<{ recommendations: Recommendation[] }>("/recommendations", preferences);
  return data.recommendations;
}

export async function createPaymentOrder(amount: number): Promise<{ orderId: string; keyId: string }> {
  const { data } = await api.post("/payments/order", { amount });
  return data;
}
