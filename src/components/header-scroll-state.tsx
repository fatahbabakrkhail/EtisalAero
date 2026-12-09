"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

export function HeaderScrollState() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    let preference: "light" | "dark" | undefined;

    try {
      const saved = localStorage.getItem("etisal-aero-theme");
      if (saved === "light" || saved === "dark") preference = saved;
    } catch {
      // Fall back to the system preference when storage is unavailable.
    }

    const theme = preference ?? (systemTheme.matches ? "dark" : "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [pathname]);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 120);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  return null;
}
