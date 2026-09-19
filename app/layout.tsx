// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arash Heidarzadeh Naeini | Frontend Engineer",
  description:
    "Portfolio of Arash Heidarzadeh Naeini — Frontend Engineer specialising in React, Next.js, TypeScript, and UI/UX.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-emerald-50">
        <div className="min-h-screen flex flex-col">
          <main className="flex-1">{children}</main>
          <footer className="border-t border-neutral-700 py-4 text-center text-sm text-neutral-400">
            © {new Date().getFullYear()} Arash Heidarzadeh Naeini
          </footer>
        </div>
      </body>
    </html>
  );
}
