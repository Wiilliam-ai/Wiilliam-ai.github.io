# Portafolio · William Castro

Sitio personal bilingüe (ES/EN) hecho con Next.js 16, Tailwind CSS 4 y exportación estática para GitHub Pages.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000/es/ o http://localhost:3000/en/. La raíz `/` redirige según el idioma del navegador.

## Dónde cambiar cosas

| Qué | Archivo |
| --- | --- |
| Todos los textos (ES y EN), experiencia, tecnologías, servicios | `content/site.ts` |
| Correo, teléfono, redes y URL del sitio | `content/site.ts` (objeto `contact` y `siteUrl`) |
| Colores y fuentes | `app/globals.css` y `lib/fonts.ts` |
| CV descargable (ES y EN) | `public/cv/` y `cvFile` en `content/site.ts` |
| Página | `app/[lang]/page.tsx` y `components/` |

## Formulario de contacto

Usa [Web3Forms](https://web3forms.com). Los mensajes llegan al correo con el que creaste la access key.
La key está en `content/site.ts` (`web3formsKey`). Es pública por diseño, así que puede ir en el código.
Si prefieres cambiarla sin tocar el código, define `NEXT_PUBLIC_WEB3FORMS_KEY` en `.env.local`.

## Publicar en GitHub Pages

1. Sube el proyecto a un repositorio público llamado `Wiilliam-ai.github.io`.
2. En Settings > Pages, elige "GitHub Actions" como origen.
3. Cada push a `main` publica el sitio en https://wiilliam-ai.github.io

Para probar la versión final en local: `npm run build` y sirve la carpeta `out/` (por ejemplo `npx serve out`).

## SEO incluido

- Páginas `/es/` y `/en/` prerenderizadas con `hreflang` y URL canónica.
- Título, descripción y Open Graph por idioma.
- Datos estructurados `Person` (schema.org) con LinkedIn y GitHub.
- `sitemap.xml` y `robots.txt` generados en el build.
