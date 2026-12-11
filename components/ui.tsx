import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={title} className="mb-24 scroll-mt-16 lg:mb-32 lg:scroll-mt-24">
      <h2 className="mb-6 font-mono text-xs uppercase tracking-widest text-acento">{title}</h2>
      {children}
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-acento/35 bg-etiqueta px-3 py-1 font-mono text-xs font-medium text-acento">
      {children}
    </li>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  download?: boolean;
}) {
  const base =
    "inline-flex items-center rounded-lg px-6 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento";
  const styles =
    variant === "primary"
      ? "bg-acento text-fondo hover:bg-[#d8b773]"
      : "border border-acento text-acento hover:bg-acento/10";
  return (
    <a href={href} className={`${base} ${styles}`} download={download || undefined}>
      {children}
    </a>
  );
}
