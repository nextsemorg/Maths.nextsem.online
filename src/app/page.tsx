import Link from "next/link";
import { BookOpen, Calculator, FileText, GraduationCap } from "lucide-react";

const tracks = [
  {
    title: "Class 1st to 10th Maths",
    description: "Chapter-wise NCERT notes, solved examples, and formula sheets.",
    icon: BookOpen,
  },
  {
    title: "Class 11th & 12th Maths",
    description: "RD Sharma, RS Aggarwal, Calculus, Algebra, and Coordinate Geometry.",
    icon: GraduationCap,
  },
  {
    title: "Quantitative Aptitude",
    description: "Number System, Unit Digit, Simple Interest, and SSC/IBPS/UPSC CSAT notes.",
    icon: Calculator,
  },
  {
    title: "Practice Papers & Notes",
    description: "School exam papers and handwritten revision sheets hosted on Google Drive.",
    icon: FileText,
  },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
          NextSem Mathematics Portal
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
          Maths Notes, Formulas &amp; Practice Resources
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Structured Mathematics study material for School Classes (1st–12th) and Competitive
          Exams — mobile-first, fast, and easy to revise.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/du-topics-in-calculus/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            DU Topics in Calculus (Sem I)
          </Link>
          <Link
            href="/about/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold transition hover:bg-[var(--border)]/30"
          >
            About Portal
          </Link>
        </div>
      </section>

      <section aria-labelledby="tracks-heading" className="space-y-4">
        <h2 id="tracks-heading" className="text-xl font-semibold">
          Study Tracks
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {tracks.map((track) => {
            const Icon = track.icon;
            return (
              <article
                key={track.title}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--accent)]/15 text-[var(--accent)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold">{track.title}</h3>
                </div>
                <p className="mt-3 text-sm text-[var(--muted)]">{track.description}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
