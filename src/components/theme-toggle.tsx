"use client";

import { Moon, Sun } from "lucide-react";

type ThemeToggleProps = {
  toLight: string;
  toDark: string;
};

export function ThemeToggle({ toLight, toDark }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("etisal:toggle-theme"))}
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
