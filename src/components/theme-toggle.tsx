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
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:bg-neutral-800"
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