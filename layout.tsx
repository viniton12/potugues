import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Língua Portuguesa — Argumentação & Gramática",
  description: "Jogo educacional interativo de Língua Portuguesa: argumentação, operadores, gramática e mais.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ background: "#07090f" }}>{children}</body>
    </html>
  );
}
