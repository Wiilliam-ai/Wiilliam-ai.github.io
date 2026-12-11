"use client";

import { useEffect, useState } from "react";

// Menú lateral que resalta la sección visible al hacer scroll (solo escritorio).
export default function SideNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="hidden lg:block" aria-label="Secciones">
      <ul className="mt-16 space-y-4">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a href={`#${item.id}`} className="group flex items-center gap-4 py-1">
                <span
                  className={`h-px transition-all group-hover:w-16 group-hover:bg-texto ${
                    isActive ? "w-16 bg-texto" : "w-8 bg-texto-2"
                  }`}
                />
                <span
                  className={`font-mono text-xs uppercase tracking-widest group-hover:text-texto ${
                    isActive ? "text-texto" : ""
                  }`}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
