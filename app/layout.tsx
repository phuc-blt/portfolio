import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nguyễn Trọng Phúc — AI Engineer & LLM Specialist",
  description: "AI Engineer specializing in Large Language Models, RAG pipelines, and Multi-Agent Systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
