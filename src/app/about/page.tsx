import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Maths.nextsem.online",
  description: "About Maths.nextsem.online, part of the NextSem learning ecosystem.",
};

export default function AboutPage() {
  return (
    <article className="space-y-4">
      <h1 className="text-2xl font-bold sm:text-3xl">About Maths.nextsem.online</h1>
      <p className="text-[var(--muted)] leading-relaxed">
        Maths.nextsem.online is an educational Mathematics portal by NextSem designed for
        school students (Classes 1st to 12th) and competitive exam aspirants preparing for
        Quantitative Aptitude.
      </p>
      <p className="text-[var(--muted)] leading-relaxed">
        Our focus is clean, mobile-friendly revision notes, formula references, and
        structured practice material.
      </p>
    </article>
  );
}
