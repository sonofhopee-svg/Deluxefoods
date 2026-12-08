import { cookies } from "next/headers";
import db from "./db";
import { hashPassword, verifyPassword, newToken } from "./password";
import type { User } from "@/types";

const COOKIE = "df_session";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

type SessionRow = {
  id: number; name: string; email: string; phone: string; role: string; created_at: string;
};

export async function getSessionUser(): Promise<User | null> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;
  const row = db
    .prepare(
      `SELECT u.id, u.name, u.email, u.phone, u.role, u.created_at
       FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token = ? AND s.expires_at > datetime('now')`
    )
    .get(token) as SessionRow | undefined;
  if (!row) return null;
  return { ...row, role: row.role as User["role"] };
}

export async function createSession(userId: number): Promise<void> {
  const token = newToken();
  db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, datetime('now', '+30 days'))").run(
    token,
    userId
  );
  const store = await cookies();
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: THIRTY_DAYS,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
  store.delete(COOKIE);
}

export function registerUser(input: {
  name: string; email: string; phone: string; password: string;
}): { ok: true; user: User } | { ok: false; error: string } {
  const email = input.email.trim().toLowerCase();
  if (!input.name.trim()) return { ok: false, error: "Please tell us your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter a valid email address." };
  if (input.password.length < 8) return { ok: false, error: "Password must be at least 8 characters." };

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) return { ok: false, error: "An account with this email already exists. Try signing in." };

  const r = db
    .prepare("INSERT INTO users (name, email, phone, password_hash, role) VALUES (?,?,?,?, 'customer')")
    .run(input.name.trim(), email, input.phone.trim(), hashPassword(input.password));
  const row = db.prepare("SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?").get(
    Number(r.lastInsertRowid)
  ) as SessionRow;
  return { ok: true, user: { ...row, role: "customer" } };
}

export function authenticate(email: string, password: string): User | null {
  const row = db
    .prepare("SELECT id, name, email, phone, role, password_hash, created_at FROM users WHERE email = ?")
    .get(email.trim().toLowerCase()) as (SessionRow & { password_hash: string }) | undefined;
  if (!row) return null;
  if (!verifyPassword(password, row.password_hash)) return null;
  const { password_hash: _ph, ...user } = row;
  return { ...user, role: row.role as User["role"] };
}

export async function requireAdmin(): Promise<User | null> {
  const user = await getSessionUser();
  if (!user || user.role !== "admin") return null;
  return user;
}
