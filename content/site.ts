// Todo el texto del portafolio vive aquí. Para cambiar un texto, edítalo en ambos idiomas.

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";
export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

// Cambia esta URL cuando tengas dominio propio.
export const siteUrl = "https://wiilliam-ai.github.io";

export const contact = {
  name: "William Castro",
  fullName: "William Aldair Castro Hilario",
  email: "wacastrohilario@gmail.com",
  phone: "+51 955 125 850",
  whatsapp: "https://wa.me/51955125850",
  linkedin: "https://www.linkedin.com/in/william-ach/",
  github: "https://github.com/Wiilliam-ai",
  // Access key de Web3Forms (https://web3forms.com). Es pública por diseño: va en el navegador.
  // Puedes sobrescribirla con la variable NEXT_PUBLIC_WEB3FORMS_KEY.
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "c42b6200-ebb8-4254-82cd-c43bcee8d435",
};

type Job = {
  period: string;
  role: string;
  company: string;
  summary: string;
  tags: string[];
};

export type Dictionary = {
  meta: { title: string; description: string };
  nav: { id: string; label: string }[];
  hero: {
    role: string;
    tagline: string;
    available: string;
    ctaPrimary: string;
    ctaSecondary: string;
    cvFile: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    stats: { value: string; label: string }[];
  };
  experience: { title: string; jobs: Job[] };
  tech: { title: string; groups: { name: string; items: string[] }[] };
  services: {
    title: string;
    lead: string;
    items: { name: string; description: string }[];
    processTitle: string;
    process: { name: string; description: string }[];
    cta: string;
  };
  contact: {
    title: string;
    heading: string;
    name: string;
    email: string;
    reason: string;
    reasons: string[];
    message: string;
    send: string;
    sending: string;
    sent: string;
    error: string;
    sentTitle: string;
    errorTitle: string;
    close: string;
  };
  footer: string;
  languageLabel: string;
};

const es: Dictionary = {
  meta: {
    title: "William Castro · Desarrollador Full Stack (Node.js, NestJS, React)",
    description:
      "Desarrollador Full Stack en Perú especializado en backend con Node.js y NestJS. Construyo sistemas web escalables, integraciones con ERP e IA, y automatización de procesos.",
  },
  nav: [
    { id: "sobre-mi", label: "Sobre mí" },
    { id: "experiencia", label: "Experiencia" },
    { id: "tecnologias", label: "Tecnologías" },
    { id: "servicios", label: "Servicios" },
    { id: "contacto", label: "Contacto" },
  ],
  hero: {
    role: "Desarrollador Full Stack · Backend con Node.js y NestJS",
    tagline:
      "Construyo sistemas web escalables, integro plataformas empresariales y automatizo procesos para que los equipos trabajen mejor.",
    available: "Disponible para empleo y proyectos freelance",
    ctaPrimary: "Cotizar un proyecto",
    ctaSecondary: "Descargar CV",
    cvFile: "/cv/CV-William-Castro-ES.pdf",
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy Bachiller en Ingeniería de Sistemas por la Universidad César Vallejo y desarrollador web desde 2023. He trabajado en consultoría, e-commerce y software empresarial, diseñando bases de datos, microservicios e integraciones con ERP e inteligencia artificial.",
      "Me gusta entender cómo opera un negocio antes de escribir código. Trabajo con Scrum, me comunico con claridad y he liderado parte de equipos de desarrollo.",
    ],
    stats: [
      { value: "3+", label: "años desarrollando" },
      { value: "4", label: "empresas" },
      { value: "2023", label: "freelance desde" },
      { value: "Perú", label: "remoto o presencial" },
    ],
  },
  experience: {
    title: "Experiencia",
    jobs: [
      {
        period: "Oct 2025 — Actualidad",
        role: "Desarrollador Backend",
        company: "RRN Consulting",
        summary:
          "Integré la API de Gemini en la revisión de documentos, diseñé el modelo de datos y los microservicios de módulos clave, y lideré parte del equipo.",
        tags: ["NestJS", "Microservicios", "Gemini API", "Bases de datos"],
      },
      {
        period: "Ene — Jul 2025",
        role: "Desarrollador Full Stack",
        company: "Sokso",
        summary:
          "Microservicios para el e-commerce, integración con Oracle NetSuite y automatización del procesamiento de PDF y CSV con Python y JavaScript.",
        tags: ["NestJS", "Next.js", "NATS", "Docker", "AWS", "NetSuite"],
      },
      {
        period: "Sep — Dic 2024",
        role: "Desarrollador Frontend",
        company: "Zona Tech Perú",
        summary:
          "Interfaces y componentes reutilizables con React y Tailwind, prototipos en Figma y trabajo bajo Scrum.",
        tags: ["React", "Tailwind", "Figma", "Scrum"],
      },
      {
        period: "Abr — Ago 2024",
        role: "Desarrollador Web",
        company: "Fireno SAC",
        summary:
          "Migración de JavaScript a React con TypeScript, nuevas APIs con Express y PHP, y reportes SQL exportados a PDF.",
        tags: ["React", "TypeScript", "Express", "PHP", "SQL"],
      },
      {
        period: "2023 — Actualidad",
        role: "Desarrollador de software",
        company: "Freelance",
        summary:
          "Software a medida para negocios, desde el análisis de su operación hasta la puesta en producción.",
        tags: ["Full Stack", "UX/UI", "Despliegue"],
      },
    ],
  },
  tech: {
    title: "Tecnologías",
    groups: [
      { name: "Backend", items: ["Node.js", "NestJS", "Express", "TypeScript", "PHP", "Python"] },
      { name: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
      { name: "Bases de datos", items: ["PostgreSQL", "MySQL", "SQL Server", "MariaDB", "MongoDB"] },
      { name: "Arquitectura", items: ["Microservicios", "NATS", "APIs REST"] },
      { name: "Cloud y DevOps", items: ["Docker", "AWS", "GitLab", "Linux"] },
      { name: "IA e integraciones", items: ["Gemini API", "NetSuite ERP"] },
      { name: "Diseño y herramientas", items: ["Figma", "LucidChart", "Postman"] },
    ],
  },
  services: {
    title: "Servicios",
    lead: "¿Tienes un negocio que necesita un sistema? Lo construyo contigo de principio a fin.",
    items: [
      { name: "Sistemas a medida", description: "Aplicaciones web para gestionar tu negocio." },
      { name: "APIs y backends", description: "Escalables, seguros y bien documentados." },
      { name: "Integraciones", description: "Con ERP y otras plataformas externas." },
      { name: "Automatización e IA", description: "Documentos, reportes, CSV y PDF." },
    ],
    processTitle: "Cómo trabajo",
    process: [
      { name: "Documentación", description: "Entiendo tu operación y defino qué se construirá." },
      { name: "Diseño UX/UI", description: "Ves la solución en un prototipo antes de programar." },
      { name: "Desarrollo", description: "Construyo el sistema con avances que puedes revisar." },
      { name: "Pruebas", description: "Verificamos juntos que todo funcione como acordamos." },
      { name: "Despliegue", description: "Lo publico y te acompaño en el arranque." },
    ],
    cta: "Cotizar un proyecto",
  },
  contact: {
    title: "Contacto",
    heading: "¿Tienes un proyecto o una vacante? Hablemos.",
    name: "Nombre",
    email: "Correo",
    reason: "Motivo",
    reasons: ["Empleo", "Proyecto freelance", "Otro"],
    message: "Mensaje",
    send: "Enviar mensaje",
    sending: "Enviando…",
    sent: "¡Gracias! Te responderé pronto.",
    error: "No se pudo enviar. Inténtalo de nuevo o escríbeme directamente al correo.",
    sentTitle: "Mensaje enviado",
    errorTitle: "No se pudo enviar",
    close: "Cerrar",
  },
  footer: "Diseñado y construido por William Castro",
  languageLabel: "Idioma",
};

const en: Dictionary = {
  meta: {
    title: "William Castro · Full Stack Developer (Node.js, NestJS, React)",
    description:
      "Full Stack Developer based in Peru, specialized in backend with Node.js and NestJS. I build scalable web systems, ERP and AI integrations, and process automation.",
  },
  nav: [
    { id: "sobre-mi", label: "About" },
    { id: "experiencia", label: "Experience" },
    { id: "tecnologias", label: "Tech stack" },
    { id: "servicios", label: "Services" },
    { id: "contacto", label: "Contact" },
  ],
  hero: {
    role: "Full Stack Developer · Backend with Node.js and NestJS",
    tagline:
      "I build scalable web systems, integrate business platforms and automate processes so teams can work better.",
    available: "Open to full-time roles and freelance projects",
    ctaPrimary: "Get a quote",
    ctaSecondary: "Download CV",
    cvFile: "/cv/CV-William-Castro-EN.pdf",
  },
  about: {
    title: "About",
    paragraphs: [
      "I hold a Bachelor's degree in Systems Engineering from Universidad César Vallejo and have been a web developer since 2023. I've worked in consulting, e-commerce and enterprise software, designing databases, microservices and integrations with ERPs and AI.",
      "I like to understand how a business runs before writing code. I work with Scrum, communicate clearly and have led part of development teams.",
    ],
    stats: [
      { value: "3+", label: "years building software" },
      { value: "4", label: "companies" },
      { value: "2023", label: "freelancing since" },
      { value: "Peru", label: "remote or on-site" },
    ],
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        period: "Oct 2025 — Present",
        role: "Backend Developer",
        company: "RRN Consulting",
        summary:
          "Integrated the Gemini API into document review, designed the data model and microservices for key modules, and led part of the team.",
        tags: ["NestJS", "Microservices", "Gemini API", "Databases"],
      },
      {
        period: "Jan — Jul 2025",
        role: "Full Stack Developer",
        company: "Sokso",
        summary:
          "Built e-commerce microservices, integrated with Oracle NetSuite, and automated PDF and CSV processing with Python and JavaScript.",
        tags: ["NestJS", "Next.js", "NATS", "Docker", "AWS", "NetSuite"],
      },
      {
        period: "Sep — Dec 2024",
        role: "Frontend Developer",
        company: "Zona Tech Perú",
        summary:
          "Built interfaces and reusable components with React and Tailwind, Figma prototypes, and worked with Scrum.",
        tags: ["React", "Tailwind", "Figma", "Scrum"],
      },
      {
        period: "Apr — Aug 2024",
        role: "Web Developer",
        company: "Fireno SAC",
        summary:
          "Migrated vanilla JavaScript to React with TypeScript, built new APIs with Express and PHP, and SQL reports exported to PDF.",
        tags: ["React", "TypeScript", "Express", "PHP", "SQL"],
      },
      {
        period: "2023 — Present",
        role: "Software Developer",
        company: "Freelance",
        summary:
          "Custom software for businesses, from analyzing their operations to production deployment.",
        tags: ["Full Stack", "UX/UI", "Deployment"],
      },
    ],
  },
  tech: {
    title: "Tech stack",
    groups: [
      { name: "Backend", items: ["Node.js", "NestJS", "Express", "TypeScript", "PHP", "Python"] },
      { name: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
      { name: "Databases", items: ["PostgreSQL", "MySQL", "SQL Server", "MariaDB", "MongoDB"] },
      { name: "Architecture", items: ["Microservices", "NATS", "REST APIs"] },
      { name: "Cloud & DevOps", items: ["Docker", "AWS", "GitLab", "Linux"] },
      { name: "AI & integrations", items: ["Gemini API", "NetSuite ERP"] },
      { name: "Design & tools", items: ["Figma", "LucidChart", "Postman"] },
    ],
  },
  services: {
    title: "Services",
    lead: "Does your business need a system? I'll build it with you from start to finish.",
    items: [
      { name: "Custom systems", description: "Web apps to run your business." },
      { name: "APIs & backends", description: "Scalable, secure and well documented." },
      { name: "Integrations", description: "With ERPs and third-party platforms." },
      { name: "Automation & AI", description: "Documents, reports, CSV and PDF." },
    ],
    processTitle: "How I work",
    process: [
      { name: "Spec", description: "I learn how you operate and define what we'll build." },
      { name: "UX/UI design", description: "You see the solution in a prototype before any code." },
      { name: "Development", description: "I build it with progress you can review." },
      { name: "Testing", description: "We check together that everything works as agreed." },
      { name: "Deployment", description: "I ship it and support you at launch." },
    ],
    cta: "Get a quote",
  },
  contact: {
    title: "Contact",
    heading: "Have a project or a role? Let's talk.",
    name: "Name",
    email: "Email",
    reason: "Reason",
    reasons: ["Job opportunity", "Freelance project", "Other"],
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    sent: "Thanks! I'll get back to you soon.",
    error: "Something went wrong. Try again or email me directly.",
    sentTitle: "Message sent",
    errorTitle: "Couldn't send",
    close: "Close",
  },
  footer: "Designed and built by William Castro",
  languageLabel: "Language",
};

export const dictionaries: Record<Locale, Dictionary> = { es, en };
