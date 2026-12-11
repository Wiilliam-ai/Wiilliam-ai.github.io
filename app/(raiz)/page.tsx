import Link from "next/link";
import LanguageRedirect from "@/components/LanguageRedirect";

// La raíz "/" envía al visitante a /es o /en según el idioma de su navegador.
export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="3; url=/es/" />
      <LanguageRedirect />
      <main className="flex min-h-screen items-center justify-center gap-6 font-mono text-sm">
        <Link className="text-acento hover:underline" href="/es/">Español</Link>
        <span>/</span>
        <Link className="text-acento hover:underline" href="/en/">English</Link>
      </main>
    </>
  );
}
