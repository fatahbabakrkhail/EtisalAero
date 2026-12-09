"use client";

import { useLayoutEffect } from "react";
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

    if (!preference) {
      const savedCookie = document.cookie.match(/(?:^|;\s*)etisal-aero-theme=(light|dark)(?:;|$)/)?.[1];
      if (savedCookie === "light" || savedCookie === "dark") preference = savedCookie;
    }

    const applyTheme = () => {
      const theme = preference ?? (systemTheme.matches ? "dark" : "light");
      document.documentElement.classList.toggle("dark", theme === "dark");
      document.documentElement.style.colorScheme = theme;

      if (preference) {
        const secure = window.location.protocol === "https:" ? "; Secure" : "";
        document.cookie = `etisal-aero-theme=${preference}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
      }
    };

    applyTheme();
    systemTheme.addEventListener("change", applyTheme);

    return () => systemTheme.removeEventListener("change", applyTheme);
  }, [pathname]);

  useLayoutEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) return;

    let previousScrolled = header.classList.contains("is-scrolled");
    const update = () => {
      const isScrolled = window.scrollY > 1;
      header.classList.toggle("is-scrolled", isScrolled);

      if (isScrolled !== previousScrolled) {
        const secure = window.location.protocol === "https:" ? "; Secure" : "";
        document.cookie = `etisal-header-scrolled=${isScrolled ? "1" : "0"}; Path=/; SameSite=Lax${secure}`;
        previousScrolled = isScrolled;
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  return null;
}
