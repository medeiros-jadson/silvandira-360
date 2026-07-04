"use client";

import { AuthProvider } from "@/hooks/use-auth";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";

type ProvidersProps = {
  children: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <AuthProvider>
      <ServiceWorkerRegister />
      {children}
    </AuthProvider>
  );
}
