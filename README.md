# davidpill47.github.io

Portfolio personal de **David Pillco**, ingeniero en computación (IA aplicada y sistemas interactivos), hecho con [Astro](https://astro.build) y desplegado en GitHub Pages.

🌐 [davidpill47.github.io](https://davidpill47.github.io) · [English](https://davidpill47.github.io/en/)

## Características

- Bilingüe (español e inglés) con `hreflang`, `canonical` y vista previa al compartir (Open Graph)
- Tema claro y oscuro: sigue al sistema y recuerda la elección del visitante
- Accesible: contraste WCAG AA en ambos temas, enlace para saltar al contenido, foco visible, menú con teclado y movimiento reducido
- Tipografías alojadas en la propia web (sin peticiones a Google Fonts)
- Datos estructurados `schema.org/Person`, `sitemap.xml` y `robots.txt`
- Formulario de contacto con [Formspree](https://formspree.io), mensajes en el idioma de la página y campo anti-spam
- Despliegue automático con GitHub Actions al hacer push a `main`

## Estructura

```
src/
├── i18n.ts       # TODO el contenido (es/en): textos, proyectos, experiencia…
├── components/   # Hero, About, Projects, Research, Experience, Skills, Education, Contact
├── layouts/      # Layout con SEO, barra de navegación, tema y pie
├── pages/        # index.astro (es), en/index.astro (en), 404.astro
└── styles/       # global.css: colores, tipografía y componentes comunes
public/
├── cv-david-pillco.pdf
├── og-es.jpg, og-en.jpg      # imagen al compartir el enlace
├── projects/                 # capturas de los proyectos
└── robots.txt, sitemap.xml
```

Para cambiar cualquier texto o añadir un proyecto basta con editar `src/i18n.ts`.

## Ejecutar en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Contacto

[contact.davidpill@gmail.com](mailto:contact.davidpill@gmail.com) · [LinkedIn](https://linkedin.com/in/dapillco47)
