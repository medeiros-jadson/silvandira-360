import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers/providers";

export const metadata: Metadata = {
  title: "Silvandira 360º",
  description: "Centro Inteligente de Gestão Escolar",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Silvandira 360º",
    statusBarStyle: "default"
  },
  icons: {
    icon: "/silvandira-mark.svg",
    apple: "/silvandira-mark.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#0f766e"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
