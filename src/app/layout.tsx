import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maths.nextsem.online | Mathematics Notes, Formulas & Practice",
  description:
    "NextSem Mathematics portal for Class 1st to 12th, Quantitative Aptitude, and competitive exam Maths notes.",
  metadataBase: new URL("https://maths.nextsem.online"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <header className="border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center text-lg font-bold tracking-tight text-[var(--accent)]"
            >
              Maths.nextsem.online
            </Link>
            <nav aria-label="Primary" className="flex flex-wrap items-center gap-2">
              <Link
                href="/du-topics-in-calculus/"
                className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium hover:bg-[var(--border)]/40"
              >
                DU Calculus
              </Link>
              <Link
                href="/about/"
                className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium hover:bg-[var(--border)]/40"
              >
                About
              </Link>
              <Link
                href="/contact/"
                className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium hover:bg-[var(--border)]/40"
              >
                Contact
              </Link>
              <ThemeToggle />
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-[var(--muted)]">
            <p>© {new Date().getFullYear()} NextSem. All rights reserved.</p>
            <div className="flex flex-wrap gap-2">
              <Link href="/about/" className="inline-flex min-h-[44px] items-center px-2 hover:underline">
                About
              </Link>
              <Link href="/contact/" className="inline-flex min-h-[44px] items-center px-2 hover:underline">
                Contact
              </Link>
              <Link href="/privacy/" className="inline-flex min-h-[44px] items-center px-2 hover:underline">
                Privacy
              </Link>
              <Link href="/terms/" className="inline-flex min-h-[44px] items-center px-2 hover:underline">
                Terms
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
