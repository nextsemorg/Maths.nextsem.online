import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Maths.nextsem.online",
  description: "Privacy Policy for Maths.nextsem.online.",
};

export default function PrivacyPage() {
  return (
    <article className="space-y-4">
      <h1 className="text-2xl font-bold sm:text-3xl">Privacy Policy</h1>
      <p className="text-[var(--muted)] leading-relaxed">
        Maths.nextsem.online respects your privacy. We do not sell personal information.
        Standard web analytics or advertising services (such as Google AdSense, if enabled)
        may use cookies in accordance with their respective privacy policies.
      </p>
      <p className="text-[var(--muted)] leading-relaxed">
        If you have questions about privacy, please contact{" "}
        <a href="mailto:nextsem.maths@gmail.com" className="text-[var(--accent)] underline">
          nextsem.maths@gmail.com
        </a>
        .
      </p>
    </article>
  );
}
