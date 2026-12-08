"use client";

import { useTheme } from "next-themes";

type ThemeToggleProps = {
  toLight: string;
  toDark: string;
};

export function ThemeToggle({ toLight, toDark }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="cursor-pointer rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
    >
      <span className="dark:hidden">{toDark}</span>
      <span className="hidden dark:inline">{toLight}</span>
    </button>
  );
}