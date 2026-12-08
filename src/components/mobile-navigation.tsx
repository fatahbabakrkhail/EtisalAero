"use client";

import { Menu } from "lucide-react";
import { useRef, type ReactNode } from "react";

export function MobileNavigation({
  label,
  navigationLabel,
  children,
}: {
  label: string;
  navigationLabel: string;
  children: ReactNode;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  return (
    <details
      ref={menu}
      className="mobile"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          toggle.current?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a") && menu.current) {
          menu.current.open = false;
        }
      }}
    >
      <summary ref={toggle} aria-label={label}><Menu aria-hidden="true" /></summary>
      <nav aria-label={navigationLabel}>{children}</nav>
    </details>
  );
}
