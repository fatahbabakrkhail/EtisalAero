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

  useEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 1);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  return null;
}
