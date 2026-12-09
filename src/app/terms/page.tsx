import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | Maths.nextsem.online",
  description: "Terms of Use for Maths.nextsem.online.",
};

export default function TermsPage() {
  return (
    <article className="space-y-4">
      <h1 className="text-2xl font-bold sm:text-3xl">Terms of Use</h1>
      <p className="text-[var(--muted)] leading-relaxed">
        All study materials, notes, and formula references on Maths.nextsem.online are
        provided for personal educational use. Redistribution for commercial purposes
        without permission is prohibited.
      </p>
    </article>
  );
}
