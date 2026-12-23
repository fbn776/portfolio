"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./solar-icon";

export function MobileMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOutside = (event: Event) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  return (
    <details className="mobile-menu" ref={menu}>
      <summary aria-label="Navigation menu"><Icon name="menu" /><Icon name="close" /></summary>
      <nav aria-label="Mobile navigation" onClick={() => { if (menu.current) menu.current.open = false; }}>
        {children}
      </nav>
    </details>
  );
}
