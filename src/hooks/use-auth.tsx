"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { demoUsers } from "@/config/roles";
import { getSupabaseClient } from "@/lib/supabase/client";
import { ROLES, type Role, type SignInInput, type UserProfile } from "@/types/auth";

type AuthContextValue = {
  user: UserProfile | null;
  loading: boolean;
  signIn: (input: SignInInput) => Promise<void>;
  signOut: () => Promise<void>;
  hasRole: (roles: Role[]) => boolean;
};

const STORAGE_KEY = "silvandira-360:user";
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type AuthProviderProps = {
  children: React.ReactNode;
};

function normalizeRole(value: unknown, fallback: Role): Role {
  return ROLES.includes(value as Role) ? (value as Role) : fallback;
}

function persistUser(user: UserProfile | null) {
  if (typeof window === "undefined") {
    return;
  }

  if (!user) {
    window.localStorage.removeItem(STORAGE_KEY);
    document.cookie = "silvandira-role=; path=/; max-age=0; SameSite=Lax";
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  document.cookie = `silvandira-role=${user.role}; path=/; max-age=604800; SameSite=Lax`;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = window.localStorage.getItem(STORAGE_KEY);

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser) as UserProfile);
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }

    setLoading(false);
  }, []);

  const signIn = useCallback(async (input: SignInInput) => {
    const supabase = getSupabaseClient();
    let nextUser: UserProfile;

    if (supabase && input.email && input.password) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: input.email,
        password: input.password
      });

      if (error) {
        throw error;
      }

      const metadata = data.user?.user_metadata ?? {};
      const role = normalizeRole(metadata.role, input.role);

      nextUser = {
        id: data.user?.id ?? demoUsers[role].id,
        name: metadata.full_name ?? metadata.name ?? demoUsers[role].name,
        email: data.user?.email ?? input.email,
        role,
        avatarUrl: metadata.avatar_url
      };
    } else {
      const demoUser = demoUsers[input.role];
      nextUser = {
        ...demoUser,
        email: input.email || demoUser.email
      };
    }

    setUser(nextUser);
    persistUser(nextUser);
  }, []);

  const signOut = useCallback(async () => {
    const supabase = getSupabaseClient();

    if (supabase) {
      await supabase.auth.signOut();
    }

    setUser(null);
    persistUser(null);
  }, []);

  const hasRole = useCallback(
    (roles: Role[]) => {
      return user ? roles.includes(user.role) : false;
    },
    [user]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      signIn,
      signOut,
      hasRole
    }),
    [hasRole, loading, signIn, signOut, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
