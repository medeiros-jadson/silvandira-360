"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { demoUsers, roleDescriptions, roleLabels } from "@/config/roles";
import { useAuth } from "@/hooks/use-auth";
import { getNavigationForRole } from "@/lib/permissions";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { ROLES, type Role } from "@/types/auth";

export function LoginForm() {
  const router = useRouter();
  const { user, signIn } = useAuth();
  const [role, setRole] = useState<Role>("direcao");
  const [email, setEmail] = useState(demoUsers.direcao.email);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const selectedRoleDescription = roleDescriptions[role];
  const supabaseReady = isSupabaseConfigured();

  const firstAllowedRoute = useMemo(() => {
    return getNavigationForRole(role)[0]?.href ?? "/dashboard";
  }, [role]);

  useEffect(() => {
    if (user) {
      router.replace(getNavigationForRole(user.role)[0]?.href ?? "/dashboard");
    }
  }, [router, user]);

  function handleRoleChange(nextRole: Role) {
    setRole(nextRole);
    setEmail(demoUsers[nextRole].email);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await signIn({
        email,
        password,
        role
      });
      router.push(firstAllowedRoute);
    } catch (signInError) {
      setError(signInError instanceof Error ? signInError.message : "Não foi possível entrar.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-md border-zinc-200 bg-white">
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <Badge variant={supabaseReady ? "default" : "secondary"}>{supabaseReady ? "Supabase" : "Demonstração"}</Badge>
          <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
        </div>
        <div>
          <CardTitle className="text-2xl">Acessar plataforma</CardTitle>
          <CardDescription className="mt-2">{selectedRoleDescription}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="role">Perfil</Label>
            <select
              id="role"
              value={role}
              onChange={(event) => handleRoleChange(event.target.value as Role)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm outline-none transition-colors focus:ring-2 focus:ring-ring"
            >
              {ROLES.map((roleOption) => (
                <option key={roleOption} value={roleOption}>
                  {roleLabels[roleOption]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="pl-9"
                autoComplete="current-password"
                placeholder={supabaseReady ? "Senha cadastrada" : "Opcional no modo demonstração"}
              />
            </div>
          </div>

          {error ? (
            <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </div>
          ) : null}

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Entrando" : "Entrar"}
            <ArrowRight className="size-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
