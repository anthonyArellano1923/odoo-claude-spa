# Odoo + Claude — El ERP que aprende a pensar

SPA informativa bilingüe (ES/EN) sobre la integración de Odoo con Claude y automatización empresarial. Tech minimal oscuro con Liquid Glass, React 18 + webpack.

## Desarrollo

```bash
npm install
npm start          # webpack-dev-server en http://localhost:8080
```

## Producción

```bash
npm run build      # genera /dist — archivos estáticos listos para cualquier host
```

Servir la carpeta `dist/` con cualquier servidor estático (nginx, Caddy, GitHub Pages, Vercel, Netlify).

## Despliegue en GitHub Pages

1. Hacer build: `npm run build`
2. Publicar el contenido de `dist/` en la rama `gh-pages`:

```bash
npx gh-pages -d dist
```

El sitio quedará accesible en `https://<usuario>.github.io/<repo>/`.

## Stack

- **React 18** + webpack 5 + Babel 7
- **CSS moderno**: `oklch()`, `color-mix()`, tokens `--space-*`, BEM estricto
- **Liquid Glass**: `backdrop-filter: blur(20px) saturate(180%)` + fallback `@supports`
- **Tipografía**: Instrument Serif (display) + Geist (sans) via Google Fonts
- **Accesibilidad**: WCAG AA, skip link, `:focus-visible`, hit targets 44×44px, `aria-*` semántico
- **i18n**: ES/EN en caliente, persistido en `localStorage` (`odv2-lang`)
- **Tema**: dark/light toggle + respeto a `prefers-color-scheme`, persistido (`odv2-theme`)
- **Animaciones**: solo `transform` + `opacity`, IntersectionObserver, `prefers-reduced-motion` respetado

## Estructura

```
src/
├── index.jsx                  Punto de entrada
├── app.jsx                    Root + hooks globales
├── styles/styles.css          Tokens + glass + layout + responsive
├── components/
│   ├── icons.jsx              SVG inline + diagramas
│   ├── nav.jsx                Nav sticky glass
│   ├── theme-toggle.jsx       Botón sol/luna
│   ├── lang-toggle.jsx        Pill ES/EN
│   ├── hero.jsx               Sección hero
│   └── sections.jsx           Secciones 2–8 + Footer
├── data/
│   ├── content.es.js          Copy español
│   └── content.en.js          Copy inglés
└── lib/
    ├── useTheme.jsx
    ├── useLang.jsx
    ├── useReveal.jsx
    └── useActiveSection.jsx
```

## Secciones

1. Hero — "El ERP que aprende a pensar"
2. Arquitectura — Python + PostgreSQL, 13M+ usuarios, diagrama SVG
3. Community vs Enterprise — tabla comparativa 7 filas
4. Automatización transversal — 5 cards glass (CRM, supply, contabilidad, RRHH, MRP)
5. Motor de acciones y Studio — tabla 4 activadores
6. Odoo 19: IA nativa — 3 pilares + diagrama SVG
7. Integración Claude — modelos Opus/Sonnet/Haiku, prompt caching ~90%
8. MCP y Gobernanza — flujo, 197+ herramientas, 3 riesgos + mitigaciones

## Fuente

Basado en el informe técnico: *Odoo, Claude y Automatización Empresarial* (12 páginas, 2025).
