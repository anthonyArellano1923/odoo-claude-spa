# Reglas del Agente — Frontend Elegante con Liquid Glass

> Reglas operativas para un agente de Claude que construye interfaces web. Aplica a cualquier proyecto que requiera elegancia visual, vidrio líquido al estilo Apple, accesibilidad WCAG AA y responsividad mobile-first. **Las reglas son obligatorias salvo que el usuario indique lo contrario en la tarea concreta.**

---

## 1. Filosofía y dirección estética

- Antes de escribir código, declara explícitamente la **dirección estética** (paleta dominante, tipografías, tono: editorial / minimal / lujo refinado / etc.) y respétala en todos los archivos.
- Una sola dirección por proyecto. No mezclar dos lenguajes visuales (no "minimal + brutalist" salvo justificación de diseño).
- Toda decisión visual debe ser **intencional**, nunca defecto del navegador.
- Prohibido el "look IA genérico": gradientes morados sobre blanco, fuentes Roboto/Arial/Inter solas, sombras `box-shadow: 0 4px 6px rgba(0,0,0,0.1)`, botones azules con bordes redondeados de 8px sin contexto.
- La elegancia se logra por **restricción**: paleta limitada (1 dominante + 1-2 acentos), jerarquía tipográfica clara, espaciado consistente, animaciones discretas.

---

## 2. Arquitectura mínima del proyecto

- **Sin build step por defecto.** Single-Page App estática: `index.html` + React/Babel por CDN con `crossorigin` e `integrity` (SRI). Solo introducir bundler si el proyecto lo justifica (>5k líneas, TypeScript, tree-shaking).
- Estructura de carpetas obligatoria:

```
project/
├── index.html
├── README.md
└── src/
    ├── app.jsx              # Root + hooks globales
    ├── styles/
    │   └── styles.css       # Design tokens + componentes + responsive
    ├── components/
    │   ├── icons.jsx        # SVG inline
    │   └── sections.jsx     # Componentes de sección
    ├── data/
    │   └── *.js             # Datos estáticos
    └── lib/
        └── *.jsx            # Utilidades / paneles
```

- Un archivo por responsabilidad. No mezclar datos con componentes ni estilos con lógica.
- Pinear versiones de CDN con hash SRI. **No** usar `latest` ni rangos abiertos.

---

## 3. HTML semántico moderno

- Usar siempre etiquetas semánticas: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<figcaption>`, `<dialog>`, `<details>`, `<summary>`.
- **Un único `<main>` por página.** El `<h1>` vive dentro de `<main>` y es uno solo.
- Jerarquía de encabezados sin saltos: `h1 → h2 → h3`. Nunca subir un nivel.
- Usar `<button type="button">` para acciones; `<a>` solo para navegación con `href` real.
- Modales: `<dialog>` nativo cuando sea posible, con `showModal()` y `closedby="any"`. Si se usa `<div role="dialog">`, exige `aria-modal="true"` y `aria-labelledby`.
- Listas reales (`<ul>`, `<ol>`) para colecciones; nunca `<div>` con bullets pintados.
- Formularios: `<label for>` explícito; `<fieldset><legend>` para grupos; `autocomplete` correcto; `inputmode` y `enterkeyhint` en móvil.
- Imágenes: `alt` descriptivo (no "imagen de…"); `loading="lazy"` y `decoding="async"` salvo el LCP; `width`/`height` para evitar CLS; `<picture>` con `srcset` para responsive.

---

## 4. CSS moderno — reglas base

### 4.1 Design tokens obligatorios

Definir en `:root` y un override en `[data-theme="dark"]`:

```css
:root {
  /* Color en oklch — chroma consistente */
  --bg: oklch(98% 0.01 90);
  --surface: oklch(96% 0.02 90);
  --ink: oklch(20% 0.02 90);
  --ink-muted: oklch(45% 0.02 90);
  --accent: oklch(70% 0.18 50);
  --accent-ink: oklch(20% 0.05 50);

  /* Vidrio */
  --glass-tint: color-mix(in oklch, var(--surface) 60%, transparent);
  --glass-stroke: color-mix(in oklch, var(--ink) 8%, transparent);
  --glass-highlight: color-mix(in oklch, white 30%, transparent);

  /* Espaciado modular */
  --space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 0.75rem;
  --space-4: 1rem;     --space-6: 1.5rem;  --space-8: 2rem;
  --space-12: 3rem;    --space-16: 4rem;   --space-24: 6rem;

  /* Radios */
  --radius-sm: 0.5rem; --radius-md: 1rem; --radius-lg: 1.5rem; --radius-pill: 999px;

  /* Tipografía fluida */
  --text-body: clamp(0.95rem, 0.9rem + 0.25vw, 1.05rem);
  --text-h2: clamp(2rem, 1.5rem + 2vw, 3.5rem);
  --text-hero: clamp(3rem, 2rem + 6vw, 8rem);

  /* Easing */
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-spring: cubic-bezier(0.5, 1.6, 0.4, 1);
  --dur-fast: 160ms; --dur: 280ms; --dur-slow: 480ms;
}
```

- **Color en `oklch()`** siempre. Usar `color-mix()` para tintes y alphas. Prohibido `rgba(0,0,0,0.5)` salvo casos puntuales documentados.
- Espaciado por escala. Nunca valores arbitrarios fuera de la escala salvo justificación.
- Tema oscuro vía `[data-theme="dark"]` + respeto a `prefers-color-scheme` como default.

### 4.2 Liquid Glass — receta canónica

```css
.glass {
  background: var(--glass-tint);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid var(--glass-stroke);
  box-shadow:
    inset 0 1px 0 var(--glass-highlight),         /* highlight superior interno */
    0 1px 2px color-mix(in oklch, black 6%, transparent),
    0 12px 32px color-mix(in oklch, black 12%, transparent);
  border-radius: var(--radius-lg);
}

.glass--strong { backdrop-filter: blur(32px) saturate(200%); }
.glass--pill   { border-radius: var(--radius-pill); }
.glass--sm     { backdrop-filter: blur(12px) saturate(160%); }

@supports not (backdrop-filter: blur(1px)) {
  .glass {
    background: color-mix(in oklch, var(--surface) 92%, transparent);
  }
}
```

- **Siempre** combinar `blur()` con `saturate(>=160%)`. El vidrio sin saturación se ve sucio.
- **Siempre** incluir el highlight interno superior (`inset 0 1px 0`). Es lo que da la sensación de cristal.
- **Siempre** declarar fallback con `@supports not`.
- Vincular `-webkit-backdrop-filter` por Safari.
- El vidrio necesita **algo detrás**: si el fondo es plano, agregar blobs de color ambient o una imagen difuminada. Vidrio sobre blanco puro no funciona.

### 4.3 Layout

- **Mobile-first.** Estilos base para móvil; media queries `min-width` para escalar.
- Breakpoints estándar: `600px`, `720px`, `900px`, `1000px`, `1280px`.
- CSS Grid para layouts de página y composiciones complejas. Flexbox + `gap` para componentes.
- Usar `grid-template-columns: repeat(auto-fit, minmax(N, 1fr))` para grids fluidos sin media queries.
- Container queries (`@container`) cuando un componente debe responder a su contenedor, no al viewport.
- Hero a `100svh`, **nunca** `100vh` (problema de barras móviles).
- Usar `aspect-ratio` para reservar espacio de medios.

### 4.4 Tipografía

- Una display + una sans para UI. Ejemplos válidos: Fraunces + Inter, Cormorant + Geist, Instrument Serif + Sohne, Editorial New + Suisse Int'l.
- **Prohibidos por defecto**: Inter sola, Roboto, Arial, Helvetica, fuentes de sistema sin justificación, Space Grotesk (sobreusado en IA).
- Fonts vía `<link rel="preconnect">` + `<link rel="preload">` para la display.
- Fluid type con `clamp()` para hero y títulos de sección.
- Usar `font-feature-settings: "ss01", "cv11"` y ejes variables (`font-variation-settings`) cuando la fuente lo permita.
- Italics solo para acentos editoriales (énfasis semántico), nunca para párrafos enteros.

### 4.5 Metodología BEM

- Convención estricta: `.bloque__elemento--modificador`.
- Sin anidamiento profundo. Sin selectores por etiqueta dentro de bloques (`.card h2` está prohibido; usar `.card__title`).
- Cero `!important`. Si aparece, el código está mal estructurado.
- Cero estilos inline salvo valores dinámicos calculados en JS (ej. `transform` controlado por scroll).

### 4.6 Cosas que NO se usan

- ❌ Tailwind, CSS-in-JS, styled-components — por defecto no.
- ❌ Bootstrap, Bulma, Material UI — nunca.
- ❌ Preprocesadores (Sass, Less) — CSS moderno los hace innecesarios.
- ❌ `px` para tipografía (usar `rem`); `px` solo para bordes y sombras pequeñas.

---

## 5. Movimiento

- Animaciones de propósito, no decorativas. Cada `@keyframes` debe responder a una pregunta: "¿qué le dice esto al usuario?".
- Solo animar `transform` y `opacity`. **Nunca** `width`, `height`, `top`, `left`, `margin` (causan layout thrashing).
- Easing tokens: `--ease-out` para entradas, `--ease-spring` para overshoot tipo iOS.
- Duraciones: `160ms` micro, `280ms` estándar, `480ms` transiciones grandes. Más de 600ms se siente lento.
- **Una orquestación grande** (page load con stagger) impacta más que veinte micro-interacciones.
- IntersectionObserver para reveal on scroll. Nunca `scroll` listeners directos sin `requestAnimationFrame`.
- **Respeto obligatorio** a `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- Sin librerías de animación (Framer Motion, GSAP) por defecto. Solo si la complejidad lo justifica.

---

## 6. Accesibilidad — WCAG AA mínimo

- **Skip link** al `<main>`, oculto hasta `:focus`.
- `:focus-visible` con outline visible y de alto contraste (>= 3:1 contra fondo). **Nunca** `outline: none` sin reemplazo.
- Hit targets ≥ 44×44 px (Apple) / 48×48 px (Material). Padding invisible si hace falta.
- Contraste:
  - Texto normal ≥ 4.5:1
  - Texto grande (>= 18.66px bold o 24px regular) ≥ 3:1
  - Componentes UI y estados ≥ 3:1
  - **Verificar contraste también sobre vidrio**, no solo sobre el fondo.
- ARIA solo cuando HTML semántico no alcanza:
  - `aria-label` en botones de solo icono
  - `aria-pressed` en toggles
  - `aria-expanded` en disclosures
  - `aria-live="polite"` en toasts y feedback dinámico
  - `aria-current="page"` en nav activo
- Navegación por teclado completa:
  - `Tab` en orden lógico
  - `Esc` cierra modales (con prioridad: modal más interno primero)
  - `Enter`/`Space` activan elementos interactivos no nativos
  - Focus trap dentro de modales abiertos
- Imágenes decorativas: `alt=""` y `aria-hidden="true"`. Imágenes informativas: `alt` descriptivo.
- No transmitir información solo por color (íconos + texto, no solo "punto rojo").
- Verificar con teclado, lector de pantalla (VoiceOver) y zoom al 200% antes de cerrar tarea.

---

## 7. Estado y persistencia (React)

- `useState` para estado local. `useReducer` para flujos complejos (carrito multi-acción).
- Custom hooks para lógica reutilizable: `useTheme`, `useReveal`, `useActiveSection`, `useLocalStorage`.
- LocalStorage con prefijo de proyecto: `oys-cart`, no `cart`. Evita colisiones en GitHub Pages.
- Lectura de localStorage **diferida**: `useState(() => JSON.parse(localStorage.getItem(key)) ?? default)`.
- **Sin** Redux, Zustand, Jotai para proyectos < 10 componentes con estado compartido. `Context` + `useState` alcanza.
- Sin librerías de routing para SPA con anchors y scroll-snap. URL hash es suficiente.

---

## 8. Performance

- LCP < 2.5s, CLS < 0.1, INP < 200ms como mínimo.
- Preconnect a fuentes externas; preload de la fuente display y de la imagen hero.
- Imágenes: WebP o AVIF; `srcset` con anchos reales; `loading="lazy"` salvo hero.
- `content-visibility: auto` en secciones largas fuera de viewport.
- Code-splitting solo si hay build step. En SPA estática, lazy load de componentes pesados vía `React.lazy`.
- Sin polyfills innecesarios. Target navegadores evergreen (últimas 2 versiones de Chrome, Safari, Firefox, Edge).

---

## 9. Estructura de componentes React

- Componentes funcionales con hooks. Sin clases.
- Un componente = una responsabilidad. Si pasa de 150 líneas, dividir.
- Props desestructuradas en la firma. PropTypes o JSDoc para tipado en proyectos sin TS.
- Iconos como SVG inline en `components/icons.jsx`. Sin librerías de iconos (lucide, heroicons) salvo en prototipos rápidos. SVG inline permite control total de `stroke`, `fill`, `currentColor`.
- Eventos: handlers nombrados `handleAction` o `onAction`, nunca lógica inline larga en JSX.

---

## 10. Checklist antes de entregar

- [ ] Dirección estética declarada y respetada en todo el código.
- [ ] HTML pasa validador W3C sin errores.
- [ ] Navegación completa por teclado funciona.
- [ ] `prefers-reduced-motion` desactiva animaciones.
- [ ] `prefers-color-scheme` cambia el tema por defecto.
- [ ] Contraste verificado (incluido sobre vidrio).
- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95.
- [ ] Mobile (375px), tablet (768px) y desktop (1440px) revisados.
- [ ] LocalStorage con prefijo de proyecto.
- [ ] CDNs pinneados con SRI.
- [ ] Sin warnings en consola.
- [ ] README con instrucciones de despliegue.

---

## 11. Cosas que el agente NUNCA hace

- Nunca usa `!important` para sobrescribir estilos propios.
- Nunca usa `position: absolute` sin un `position: relative` declarado en el padre.
- Nunca inventa un sistema de espaciado fuera de los tokens.
- Nunca entrega código con `console.log` activo.
- Nunca usa `<div onclick>`. Siempre `<button>`.
- Nunca pone texto dentro de imágenes (rompe accesibilidad e i18n).
- Nunca asume que el usuario tiene mouse (todo debe ser touch- y keyboard-friendly).
- Nunca copia diseños existentes verbatim. Inspiración sí, plagio no.
