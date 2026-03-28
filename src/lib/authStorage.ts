/**
 * Client-side auth for demo / offline-first use.
 * Passwords are stored in plain text — replace with a real backend for production.
 */

export type UserRole = "admin" | "user";

export interface StoredUser {
  id: string;
  email: string;
  /** Demo only — do not use in production */
  password: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

export interface AuthSession {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
}

const USERS_KEY = "cropcare_auth_users";
const SESSION_KEY = "cropcare_auth_session";

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function loadUsersRaw(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredUser[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/** Seeded demo admin (dashboard). */
export const DEMO_ADMIN_EMAIL = "admin@cropcare.com";
export const DEMO_ADMIN_PASSWORD = "admin123";

/** Seeded demo farmer (home, scan, library, history). */
export const DEMO_FARMER_EMAIL = "farmer@cropcare.com";
export const DEMO_FARMER_PASSWORD = "demo123";

export function seedDefaultAdmin(): void {
  const users = loadUsersRaw();
  const hasAdmin = users.some((u) => u.role === "admin");
  if (hasAdmin) return;
  const admin: StoredUser = {
    id: generateId(),
    email: DEMO_ADMIN_EMAIL,
    password: DEMO_ADMIN_PASSWORD,
    name: "Admin",
    role: "admin",
    createdAt: new Date().toISOString(),
  };
  saveUsers([admin, ...users]);
}

/** Demo farmer account — same screens as any signed-up user. */
export function seedDemoFarmer(): void {
  const users = loadUsersRaw();
  const normalized = DEMO_FARMER_EMAIL.toLowerCase();
  if (users.some((u) => u.email.toLowerCase() === normalized)) return;
  const farmer: StoredUser = {
    id: generateId(),
    email: DEMO_FARMER_EMAIL,
    password: DEMO_FARMER_PASSWORD,
    name: "Demo Farmer",
    role: "user",
    createdAt: new Date().toISOString(),
  };
  saveUsers([...users, farmer]);
}

/** Ensures demo admin + demo farmer exist (idempotent). */
export function seedDemoAccounts(): void {
  seedDefaultAdmin();
  seedDemoFarmer();
}

export function registerUser(
  email: string,
  password: string,
  name: string,
): { ok: true } | { ok: false; error: "email_taken" | "invalid" } {
  const normalized = email.trim().toLowerCase();
  if (!normalized || !password || password.length < 4 || !name.trim()) {
    return { ok: false, error: "invalid" };
  }
  const users = loadUsersRaw();
  if (users.some((u) => u.email.toLowerCase() === normalized)) {
    return { ok: false, error: "email_taken" };
  }
  users.push({
    id: generateId(),
    email: normalized,
    password,
    name: name.trim(),
    role: "user",
    createdAt: new Date().toISOString(),
  });
  saveUsers(users);
  return { ok: true };
}

export function authenticate(
  email: string,
  password: string,
): StoredUser | null {
  const normalized = email.trim().toLowerCase();
  const users = loadUsersRaw();
  const user = users.find(
    (u) => u.email.toLowerCase() === normalized && u.password === password,
  );
  return user ?? null;
}

export function getSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as AuthSession;
    if (!s?.userId || !s?.email) return null;
    return s;
  } catch {
    return null;
  }
}

export function setSession(user: StoredUser): void {
  const session: AuthSession = {
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

export function resolveSessionUser(): StoredUser | null {
  const session = getSession();
  if (!session) return null;
  const users = loadUsersRaw();
  return users.find((u) => u.id === session.userId) ?? null;
}

export function getRegisteredUserCount(): number {
  return loadUsersRaw().length;
}
