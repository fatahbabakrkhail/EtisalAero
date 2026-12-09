"use client";

import { Moon, Sun } from "lucide-react";

type ThemeToggleProps = {
  toLight: string;
  toDark: string;
};

export function ThemeToggle({ toLight, toDark }: ThemeToggleProps) {
  const toggleTheme = () => {
    const root = document.documentElement;
    const theme = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;

    try {
      localStorage.setItem("etisal-aero-theme", theme);
    } catch {
      // Keep the selected theme active for this visit.
    }

    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `etisal-aero-theme=${theme}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="control"
    >
      <span className="dark:hidden" title={toDark}>
        <Moon aria-hidden="true" className="size-5" />
        <span className="sr-only">{toDark}</span>
      </span>

      <span className="hidden dark:inline-flex" title={toLight}>
        <Sun aria-hidden="true" className="size-5" />
        <span className="sr-only">{toLight}</span>
      </span>
    </button>
  );
}
