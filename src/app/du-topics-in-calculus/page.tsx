import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, ExternalLink, FileText, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "DU Topics in Calculus (Sem I) | Maths.nextsem.online",
  description:
    "Complete syllabus and topics for DU B.A./B.Sc. (Prog.) Category III Discipline Specific Core Course: Topics in Calculus (UPC 2352571101).",
};

const units = [
  {
    unit: "Unit – 1",
    hours: "20 hours",
    title: "Limits, Continuity and Differentiability",
    pdfUrl: "https://drive.google.com/file/d/1oWiyEVNrCswUnvUHlXjOz-OzQFYykaDU/view?usp=sharing",
    lightPdfUrl: "https://drive.google.com/file/d/18WYd1XyrI_vkTjUrareN5jKIU1K6VKnj/view?usp=sharing",
    topics: [
      "Limit of a function",
      "ε–δ definition of a limit",
      "Infinite limits",
      "Continuity and types of discontinuities",
      "Differentiability of a function",
      "Successive differentiation: Calculation of the nth derivatives, Leibnitz theorem",
      "Partial differentiation",
      "Euler's theorem on homogeneous functions",
    ],
  },
  {
    unit: "Unit – 2",
    hours: "20 hours",
    title: "Mean Value Theorems and its Applications",
    pdfUrl: "https://drive.google.com/file/d/1iKgGmtgTPxOkugKDJ6TN4G3dSpOKEkcH/view?usp=sharing",
    lightPdfUrl: "https://drive.google.com/file/d/1URXg69YWcoOtCWSO_G2E4f_KkFLa0oo6/view?usp=sharing",
    topics: [
      "Rolle's theorem",
      "Mean value theorems and applications to monotonic functions and inequalities",
      "Taylor's theorem, Taylor's series",
      "Maclaurin's series expansions of eˣ, sin x, cos x, log(1 + x) and (1 + x)ⁿ",
      "Indeterminate forms",
    ],
  },
  {
    unit: "Unit – 3",
    hours: "20 hours",
    title: "Tracing of Curves and Reduction Formulae",
    pdfUrl: "https://drive.google.com/file/d/1pPrvL9g-F29oO6uRVvQoqB5ZT-u5Bnxk/view?usp=sharing",
    lightPdfUrl: "https://drive.google.com/file/d/1oo9-APXyuGWHJS891w3mrJWgLmVH9pPi/view?usp=sharing",
    topics: [
      "Asymptotes (parallel to axes and oblique)",
      "Concavity and inflexion points",
      "Singular points, Tangents at the origin and nature of singular points",
      "Curve tracing (cartesian and polar equations)",
      "Reduction formulae for ∫ sinⁿx dx, ∫ cosⁿx dx, and ∫ sinᵐx cosⁿx dx and their applications",
    ],
  },
];

const learningObjectives = [
  "Introduce the basic tools of calculus which are helpful in understanding their applications in many real-world problems.",
  "Understand/create various mathematical models in everyday life.",
];

const learningOutcomes = [
  "Understand continuity and differentiability in terms of limits and graphs of certain functions.",
  "Describe asymptotic behaviour in terms of limits involving infinity.",
  "Use of derivatives to explore the behaviour of a given function locating and classifying its extrema and graphing the function.",
  "Apply the concepts of asymptotes, and inflexion points in tracing of cartesian curves.",
  "Compute the reduction formulae of standard transcendental functions with applications.",
];

const essentialReadings = [
  "Prasad, Gorakh (2016). Differential Calculus (19th ed.). Pothishala Pvt. Ltd. Allahabad.",
  "Prasad, Gorakh (2015). Integral Calculus. Pothishala Pvt. Ltd. Allahabad.",
];

const suggestiveReadings = [
  "Apostol, T. M. (2007). Calculus: One-Variable Calculus with An Introduction to Linear Algebra (2nd ed.). Vol. 1. Wiley India Pvt. Ltd.",
  "Ross, Kenneth. A. (2013). Elementary Analysis: The Theory of Calculus (2nd ed.). Undergraduate Texts in Mathematics. Springer. Indian reprint.",
];

export default function DuTopicsInCalculusPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>

      {/* Course Header */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
          <span>B.Sc. (Prog.) / B.A. (Prog.) with Mathematics as Non-Major</span>
          <span>•</span>
          <span>Category III</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Discipline Specific Core Course: Topics in Calculus
        </h1>
        <p className="text-sm text-[var(--muted)]">
          University of Delhi (DU) • Semester I • Unique Paper Code (UPC):{" "}
          <span className="font-semibold text-[var(--text)]">2352571101</span>
        </p>

        {/* Drive Resource Buttons */}
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="https://drive.google.com/file/d/1_sVpDlqrzN-xmDK91oaS3__IUk0yM34t/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            All Formulae + Derivations (Dark)
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://drive.google.com/file/d/1C91Va5WZdBvX94l1LsI9bFxqo9GG9ZWe/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--border)]/30"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            All Formulae + Derivations (Light)
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://drive.google.com/file/d/1xWSUZTFj15EpVQ2-AL7Mt5WQaXOuCa4Y/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--border)]/30"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Complete Workbook PDF
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://drive.google.com/file/d/1P7AsqOdOx4K2v4Z1CwiorDkd3ZhAGdiK/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--border)]/30"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            PYQs PDF (2023–2024)
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://drive.google.com/file/d/1-DyW5gGkVjlF_2_-i4Nq-cp6E0ZFuZeM/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--border)]/30"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Official Syllabus PDF (Drive)
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://drive.google.com/drive/folders/11wGN_7OGtXuk-KvLN_H7mQi3Z22-oowX?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--border)]/30"
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            All Drive Files
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Credit Distribution, Eligibility & Pre-requisites */}
      <section aria-labelledby="credits-heading" className="space-y-3">
        <h2 id="credits-heading" className="text-xl font-semibold">
          Credit Distribution, Eligibility &amp; Pre-requisites
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Course Title", value: "Topics in Calculus" },
            { label: "Total Credits", value: "4" },
            { label: "Lecture / Tutorial", value: "3 L + 1 T" },
            { label: "Practical", value: "0 (NIL)" },
            { label: "Eligibility", value: "Class XII pass with Maths" },
            { label: "Pre-requisite", value: "Nil" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
            >
              <p className="text-xs text-[var(--muted)]">{item.label}</p>
              <p className="mt-1 text-sm font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Syllabus Units */}
      <section aria-labelledby="syllabus-heading" className="space-y-4">
        <h2 id="syllabus-heading" className="text-xl font-semibold">
          Syllabus of DSC (Theory)
        </h2>
        <div className="space-y-4">
          {units.map((u) => (
            <article
              key={u.unit}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-lg bg-[var(--accent)]/15 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                  {u.unit}
                </span>
                <span className="text-xs font-medium text-[var(--muted)]">
                  {u.hours}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold">{u.title}</h3>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={u.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)]/15 px-3.5 py-2 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)]/25"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Dark PDF (OneNote)
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={u.lightPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] px-3.5 py-2 text-xs font-semibold transition hover:bg-[var(--border)]/30"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Light PDF (Print)
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5">
                {u.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="text-sm text-[var(--muted)]">
          <strong>Practical component (if any):</strong> NIL
        </p>
      </section>

      {/* Learning Objectives & Outcomes */}
      <section className="grid gap-4 sm:grid-cols-2">
        <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <GraduationCap className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Learning Objectives
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            {learningObjectives.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <CheckCircle2 className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Learning Outcomes
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            {learningOutcomes.map((out) => (
              <li key={out}>{out}</li>
            ))}
          </ul>
        </article>
      </section>

      {/* Readings */}
      <section className="grid gap-4 sm:grid-cols-2">
        <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-lg font-semibold">Essential Readings</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            {essentialReadings.map((book) => (
              <li key={book}>{book}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-lg font-semibold">Suggestive Readings</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            {suggestiveReadings.map((book) => (
              <li key={book}>{book}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
