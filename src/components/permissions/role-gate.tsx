"use client";

import { useAuth } from "@/hooks/use-auth";
import type { Role } from "@/types/auth";

type RoleGateProps = {
  allow: Role[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

export function RoleGate({ allow, children, fallback = null }: RoleGateProps) {
  const { user } = useAuth();

  if (!user || !allow.includes(user.role)) {
    return fallback;
  }

  return children;
}
