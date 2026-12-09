"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, BookOpen } from "lucide-react";

type Theme = "day" | "sepia" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const saved = (localStorage.getItem("maths-theme") as Theme | null) ?? "dark";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const cycleTheme = (next: Theme) => {
    setTheme(next);
    localStorage.setItem("maths-theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1"
    >
      <button
        type="button"
        onClick={() => cycleTheme("day")}
        aria-pressed={theme === "day"}
        title="Day Mode"
        className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold transition ${
          theme === "day" ? "bg-[var(--accent)] text-white" : "text-[var(--muted)] hover:text-[var(--text)]"
        }`}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Day</span>
      </button>
      <button
        type="button"
        onClick={() => cycleTheme("sepia")}
        aria-pressed={theme === "sepia"}
        title="Sepia Mode"
        className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold transition ${
          theme === "sepia" ? "bg-[var(--accent)] text-white" : "text-[var(--muted)] hover:text-[var(--text)]"
        }`}
      >
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Sepia</span>
      </button>
      <button
        type="button"
        onClick={() => cycleTheme("dark")}
        aria-pressed={theme === "dark"}
        title="Dark Mode"
        className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold transition ${
          theme === "dark" ? "bg-[var(--accent)] text-white" : "text-[var(--muted)] hover:text-[var(--text)]"
        }`}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Dark</span>
      </button>
    </div>
  );
}
