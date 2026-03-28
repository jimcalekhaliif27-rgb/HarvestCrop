import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { StoredUser, UserRole } from "@/lib/authStorage";
import {
  authenticate,
  clearSession,
  getSession,
  registerUser,
  resolveSessionUser,
  seedDemoAccounts,
  setSession,
} from "@/lib/authStorage";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (
    email: string,
    password: string,
  ) => Promise<
    { ok: true; role: UserRole } | { ok: false; error: string }
  >;
  signup: (
    email: string,
    password: string,
    name: string,
  ) => Promise<{ ok: true } | { ok: false; error: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function toAuthUser(u: StoredUser): AuthUser {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedDemoAccounts();
    const stored = resolveSessionUser();
    const sess = getSession();
    if (stored && sess && stored.id === sess.userId) {
      setUser(toAuthUser(stored));
    } else {
      clearSession();
      setUser(null);
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const u = authenticate(email, password);
    if (!u) {
      return { ok: false as const, error: "invalid_credentials" };
    }
    setSession(u);
    setUser(toAuthUser(u));
    return { ok: true as const, role: u.role };
  }, []);

  const signup = useCallback(
    async (email: string, password: string, name: string) => {
      const result = registerUser(email, password, name);
      if (!result.ok) {
        return {
          ok: false as const,
          error: result.error,
        };
      }
      return { ok: true as const };
    },
    [],
  );

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, signup, logout }),
    [user, loading, login, signup, logout],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
