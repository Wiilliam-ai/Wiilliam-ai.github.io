import { notFound } from "next/navigation";
import { contact, dictionaries, hasLocale } from "@/content/site";
import SideNav from "@/components/SideNav";
import ContactForm from "@/components/ContactForm";
import { Section, Tag, ButtonLink } from "@/components/ui";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];
  const other = lang === "es" ? "en" : "es";

  return (
    <div className="relative mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
      {/* Brillo sutil de fondo */}
      <div
        aria-hidden
        className="pointer-events-none fixed -left-72 -top-96 -z-10 size-[900px] rounded-full bg-[radial-gradient(circle,rgba(41,84,158,0.35)_0%,rgba(11,26,51,0)_70%)]"
      />

      <div className="lg:flex lg:justify-between lg:gap-16">
        {/* Columna izquierda: fija en escritorio */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-24">
          <div>
            <div className="mb-10 flex items-center gap-2 font-mono text-xs tracking-wider">
              <span className="text-acento">{lang.toUpperCase()}</span>
              <span>/</span>
              <a
                href={`/${other}/`}
                hrefLang={other}
                className="transition-colors hover:text-acento"
                aria-label={`${t.languageLabel}: ${other.toUpperCase()}`}
              >
                {other.toUpperCase()}
              </a>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-texto sm:text-5xl lg:text-[56px] lg:leading-[64px]">
              {contact.name}
            </h1>
            <h2 className="mt-4 max-w-md font-display text-lg font-semibold text-texto sm:text-xl">
              {t.hero.role}
            </h2>
            <p className="mt-4 max-w-sm leading-7">{t.hero.tagline}</p>

            <p className="mt-8 flex items-center gap-2 text-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {t.hero.available}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#contacto">{t.hero.ctaPrimary}</ButtonLink>
              <ButtonLink href={t.hero.cvFile} variant="secondary" download>
                {t.hero.ctaSecondary}
              </ButtonLink>
            </div>

            <SideNav items={t.nav} />
          </div>

          <ul className="mt-10 flex gap-6 text-sm" aria-label="Redes">
            <li>
              <a className="transition-colors hover:text-acento" href={contact.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-acento" href={contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-acento" href={contact.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp ↗
              </a>
            </li>
          </ul>
        </header>

        {/* Columna derecha: contenido */}
        <main className="pt-20 lg:w-[54%] lg:py-24">
          <Section id="sobre-mi" title={t.about.title}>
            {t.about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mb-4 leading-7">
                {p}
              </p>
            ))}
            <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {t.about.stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-borde bg-superficie/60 p-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-2xl font-semibold text-texto">{s.value}</dd>
                  <dd className="mt-1 text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="experiencia" title={t.experience.title}>
            <ol className="group/list space-y-4">
              {t.experience.jobs.map((job) => (
                <li
                  key={job.company + job.period}
                  className="grid gap-2 rounded-xl border border-transparent p-5 transition-all hover:border-borde hover:bg-superficie/60 sm:grid-cols-[140px_1fr] sm:gap-6 lg:group-hover/list:opacity-60 lg:hover:!opacity-100"
                >
                  <p className="pt-1 font-mono text-xs uppercase tracking-wide">{job.period}</p>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-texto">
                      {job.role} · <span className="text-texto">{job.company}</span>
                    </h3>
                    <p className="mt-2 text-sm leading-6">{job.summary}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="tecnologias" title={t.tech.title}>
            <dl className="space-y-5">
              {t.tech.groups.map((g) => (
                <div key={g.name} className="grid gap-2 sm:grid-cols-[160px_1fr] sm:gap-6">
                  <dt className="text-sm text-texto">{g.name}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <Tag key={item}>{item}</Tag>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="servicios" title={t.services.title}>
            <p className="font-display text-xl font-semibold leading-8 text-texto">{t.services.lead}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.services.items.map((s) => (
                <li key={s.name} className="rounded-xl border border-borde bg-superficie/60 p-5">
                  <h3 className="font-display text-lg font-semibold text-texto">{s.name}</h3>
                  <p className="mt-1 text-sm">{s.description}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 font-mono text-xs uppercase tracking-widest text-texto">{t.services.processTitle}</h3>
            <ol className="mt-4 grid gap-4 sm:grid-cols-5">
              {t.services.process.map((step, i) => (
                <li key={step.name} className="border-t border-acento pt-3">
                  <span className="font-mono text-xs text-acento">0{i + 1}</span>
                  <p className="mt-1 text-sm font-medium text-texto">{step.name}</p>
                  <p className="mt-1 text-xs leading-5">{step.description}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <ButtonLink href="#contacto">{t.services.cta}</ButtonLink>
            </div>
          </Section>

          <Section id="contacto" title={t.contact.title}>
            <p className="font-display text-3xl font-semibold leading-10 text-texto">{t.contact.heading}</p>
            <ContactForm t={t.contact} />
          </Section>

          <footer className="pb-16 font-mono text-xs">
            {t.footer} · {new Date().getFullYear()}
          </footer>
        </main>
      </div>
    </div>
  );
}
