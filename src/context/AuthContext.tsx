import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import type { AppUser, Role } from "@/types/User";

/**
 * AuthContext — wraps Lovable Cloud (Supabase) auth so the rest of the app
 * can read `user`, `loading`, and call `login` / `logout` without touching
 * Supabase directly.
 *
 * Notes:
 * - We never store JWTs in localStorage manually. Supabase persists the
 *   session securely and auto-refreshes it; we just listen for changes.
 * - The user's role is read from the `user_roles` table (RLS enforced).
 */

interface AuthContextValue {
  user: AppUser | null;
  session: Session | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Fetch the role for a given auth user. Defaults to "customer" if none set.
async function fetchRole(userId: string): Promise<Role> {
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .order("role", { ascending: true }) // 'admin' < 'customer' alphabetically
    .maybeSingle();

  if (error || !data) return "customer";
  return data.role as Role;
}

function buildAppUser(session: Session | null, role: Role): AppUser | null {
  if (!session?.user) return null;
  const meta = (session.user.user_metadata ?? {}) as { name?: string; full_name?: string };
  return {
    id: session.user.id,
    email: session.user.email ?? "",
    name: meta.name ?? meta.full_name ?? session.user.email?.split("@")[0] ?? "User",
    role,
  };
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1) Subscribe FIRST so we never miss an event between mount and getSession.
    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (!nextSession) {
        setUser(null);
        return;
      }
      // Defer Supabase calls out of the callback to avoid deadlocks.
      setTimeout(async () => {
        const role = await fetchRole(nextSession.user.id);
        setUser(buildAppUser(nextSession, role));
      }, 0);
    });

    // 2) Then hydrate any existing session on first load.
    supabase.auth.getSession().then(async ({ data: { session: existing } }) => {
      setSession(existing);
      if (existing) {
        const role = await fetchRole(existing.user.id);
        setUser(buildAppUser(existing, role));
      }
      setLoading(false);
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  const login: AuthContextValue["login"] = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    return { error: null };
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  const value = useMemo(
    () => ({ user, session, loading, login, logout }),
    [user, session, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
