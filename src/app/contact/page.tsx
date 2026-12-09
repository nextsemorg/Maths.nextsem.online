import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Maths.nextsem.online",
  description: "Contact NextSem for Maths.nextsem.online support and academic queries.",
};

export default function ContactPage() {
  return (
    <article className="space-y-4">
      <h1 className="text-2xl font-bold sm:text-3xl">Contact Us</h1>
      <p className="text-[var(--muted)] leading-relaxed">
        For feedback, corrections, or study material requests on Maths.nextsem.online,
        reach out to NextSem:
      </p>
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm space-y-2">
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:nextsem.maths@gmail.com" className="text-[var(--accent)] underline">
            nextsem.maths@gmail.com
          </a>
        </p>
        <p>
          <strong>Portal:</strong> https://maths.nextsem.online
        </p>
      </div>
    </article>
  );
}
