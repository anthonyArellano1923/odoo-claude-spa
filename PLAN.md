# Plan — SPA informativa sobre Odoo + Claude (Liquid Glass / Tech minimal oscuro)

## Contexto

Construir una Single-Page Application **estática, informativa y bilingüe (ES/EN)** que divulgue el contenido del informe `Odoo, Claude y Automatización Empresarial.pdf` (12 páginas, fuentes citadas). El objetivo es **comunicación, no captación**: sin formularios, sin pitch comercial, sin CTAs de contacto. La pieza debe leerse como un ensayo técnico de revista premium — long-form scroll en una sola página densa, dirigida a tomadores de decisión técnica/empresarial.

El estándar de calidad es el documento `frontend-agent.md` de este repositorio: SPA sin build step (React+Babel por CDN con SRI), CSS moderno con `oklch()` y `color-mix()`, **Liquid Glass canónico** (blur + saturate + highlight interno + fallback `@supports`), tipografía fluida con `clamp()`, BEM estricto, accesibilidad WCAG AA, `prefers-reduced-motion` y `prefers-color-scheme` respetados. Las reglas son obligatorias.

---

## Decisiones de diseño confirmadas

| Eje | Decisión |
|---|---|
| Dirección estética | **Tech minimal oscuro** (default dark, con override claro vía `prefers-color-scheme: light`) |
| Propósito | **Informativo puro** — sin CTA comercial, sin formularios |
| Idioma | **Bilingüe ES/EN** — toggle persistente en `localStorage` con prefijo `odv2-` |
| Alcance | **Long-form scroll**, 1 página densa, 8 secciones con nav por anchors |
| Toggles UI | **Theme toggle** (sol/luna) + **Language toggle** (ES/EN segmented pill) visibles en el nav sticky, ambos persistidos |

### Sistema visual

- **Paleta dominante (dark default)**: fondo casi negro `oklch(14% 0.02 260)`, surface `oklch(20% 0.025 260)`, tinta `oklch(96% 0.01 260)`, acento ámbar cálido `oklch(78% 0.16 65)` (alusión a la identidad Anthropic sin copiarla). Un único acento + un secundario frío para diagramas (`oklch(70% 0.12 220)`).
- **Ambient blobs**: dos `<div>` con `radial-gradient` desenfocados detrás del contenido para que el vidrio tenga algo que filtrar (el frontend-agent prohíbe vidrio sobre fondo plano).
- **Tipografía**: display = **Instrument Serif** (titulares y hero), sans = **Geist** (UI y body). Ambas por Google Fonts con `preconnect` + `preload` para la display.
- **Glass**: receta canónica del agente (blur 20px, saturate 180%, highlight interno `inset 0 1px 0`, fallback `@supports not`). Variantes `.glass--strong` para nav sticky, `.glass--pill` para chips, `.glass--sm` para badges.

---

## Estructura del SPA (8 secciones)

| # | Sección | Contenido (del PDF) |
|---|---|---|
| 1 | **Hero** | Título: "El ERP que aprende a pensar". Subtítulo sobre la convergencia Odoo + IA agéntica. Indicador de scroll. |
| 2 | **Arquitectura** | Núcleo Python + PostgreSQL, modularidad, 13M+ usuarios. Diagrama SVG inline simple. |
| 3 | **Community vs Enterprise** | Tabla comparativa (7 filas: licencia, móvil, contabilidad, logística, personalización, IA, soporte). |
| 4 | **Automatización transversal** | CRM, ventas, cadena de suministro, contabilidad OCR, RRHH/MRP. Grid de 5 cards de vidrio. |
| 5 | **Motor de acciones y Studio** | Tabla de tipos de activadores (Al Guardar, Al Cambio UI, Condición temporal, Al Eliminar). |
| 6 | **Odoo 19: IA nativa** | Los 3 pilares: Base vectorial (pgvector), Agentes, Herramientas. Diagrama de flujo SVG. |
| 7 | **Integración Claude** | Tabla de modelos (Opus/Sonnet/Haiku 4.5), módulos del Apps Store, beneficio de prompt caching (~90%). |
| 8 | **MCP y gobernanza** | MCP como puente Odoo↔Claude (consulta → traducción → ejecución). Riesgos (deuda técnica, criterio de negocio, dependencia) con sus mitigaciones. Cierre con conclusión. |

Footer: créditos al informe fuente, fecha, enlaces a referencias clave del PDF (apps.odoo.com, documentación Odoo 19, anthropic.com).

---

## Arquitectura de archivos

```
project/
├── index.html                  # Shell, fonts preload, CDN scripts con SRI
├── README.md                   # Despliegue (GitHub Pages / cualquier static host)
└── src/
    ├── app.jsx                 # Root, hooks globales (useTheme, useLang, useActiveSection)
    ├── styles/
    │   └── styles.css          # Tokens + glass + componentes + responsive + a11y
    ├── components/
    │   ├── icons.jsx           # SVGs inline (logo, chevron, sun/moon, globe, sección icons)
    │   ├── nav.jsx             # Nav sticky con anchors + ThemeToggle + LangToggle
    │   ├── theme-toggle.jsx    # Botón sol/luna (aria-pressed, 44x44, fade SVG)
    │   ├── lang-toggle.jsx     # Segmented pill ES/EN (.glass--pill)
    │   ├── hero.jsx            # Sección 1
    │   └── sections.jsx        # Secciones 2-8 (cada una como componente)
    ├── data/
    │   ├── content.es.js       # Copy completo en español derivado del PDF
    │   ├── content.en.js       # Traducción al inglés
    │   └── references.js       # 41 referencias citadas del PDF
    └── lib/
        ├── useReveal.jsx       # IntersectionObserver para fade-in al scroll
        ├── useActiveSection.jsx# Highlight de anchor activo en nav
        ├── useLang.jsx         # Estado ES/EN persistido (odv2-lang) + actualiza <html lang>
        └── useTheme.jsx        # Estado dark/light persistido (odv2-theme) + escucha prefers-color-scheme
```

**Sin build step**. React 18 + Babel standalone por CDN con `crossorigin` e `integrity` (hashes SRI pinneados). Tema oscuro por default; `prefers-color-scheme: light` aplica override automático mediante `[data-theme]` controlado por hook.

### Toggles UI (en el nav sticky de vidrio)

- **Theme toggle**: botón circular `aria-label="Cambiar tema"` con icono SVG sol/luna que cruza-fade según el estado. `aria-pressed` refleja si está en dark. Hit target 44×44px. Estados: respeta `prefers-color-scheme` en primer load; al pulsar, el valor manual se guarda en `localStorage` como `odv2-theme` (`"dark" | "light"`) y sobreescribe la preferencia del sistema. Aplica `[data-theme="dark|light"]` al `<html>`.
- **Language toggle**: segmented pill de vidrio (`.glass--pill`) con dos botones `ES` / `EN`. `aria-pressed` en el activo, `aria-label="Idioma: Español"` / `"Language: English"`. Cambio en caliente sin reload — re-renderiza el árbol React desde el hook `useLang` que lee `content.es.js` o `content.en.js`. Persiste en `localStorage` como `odv2-lang` (`"es" | "en"`). Actualiza también el atributo `<html lang="…">` para lectores de pantalla.
- Ambos toggles son **navegables por teclado** (Tab + Enter/Space), tienen `:focus-visible` con outline 3:1 verificado sobre el fondo de vidrio, y respetan `prefers-reduced-motion` (sin transición de icono si está activo).

---

## Reglas de implementación críticas (del frontend-agent)

- **Color en `oklch()` siempre**; nunca `rgba(0,0,0,0.X)` salvo justificación.
- **Espaciado por tokens** (`--space-1` a `--space-24`); cero valores arbitrarios.
- **Hero a `100svh`**, nunca `100vh`.
- Tipografía fluida con `clamp()` en hero/h2.
- Grids fluidos con `repeat(auto-fit, minmax(N, 1fr))`.
- BEM estricto: `.section__title--accent`. Cero `!important`, cero estilos inline (salvo dinámicos JS), cero anidamiento profundo.
- Animaciones **solo `transform` y `opacity`**. Reveal-on-scroll con IntersectionObserver, nunca scroll listeners directos.
- `@media (prefers-reduced-motion: reduce)` desactiva todo movimiento.
- Skip link al `<main>`, `:focus-visible` con outline 3:1, hit targets ≥44×44px, contraste verificado **sobre vidrio**.
- Imágenes/diagramas como **SVG inline** con `currentColor` para que respondan al tema.
- LocalStorage con prefijo `odv2-` (`odv2-lang`, `odv2-theme`).
- CDNs pinneados con SRI; sin `latest`.

### Diagramas SVG necesarios

1. **Arquitectura Odoo** (sección 2): núcleo Python+Postgres con módulos satelitales.
2. **Tres pilares IA Odoo 19** (sección 6): pgvector → Agente → Herramientas como tres bloques de vidrio conectados.
3. **Flujo MCP** (sección 8): Usuario → Claude → MCP Server → Odoo (197+ tools) → ejecución.

Todos en `components/icons.jsx`, ≤150 líneas por archivo (dividir si crece).

---

## Verificación end-to-end

1. **Servir local**: `python3 -m http.server 8000` y abrir `http://localhost:8000`. Verificar que no hay warnings en consola.
2. **Lighthouse** (Chrome DevTools, modo móvil y desktop):
   - Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95.
   - LCP < 2.5s, CLS < 0.1, INP < 200ms.
3. **Viewports**: 375px (iPhone SE), 768px (tablet), 1440px (desktop), 2560px (4K). Cada uno sin scroll horizontal ni overflow.
4. **Teclado**: Tab recorre nav → secciones → footer en orden lógico; skip link visible al primer Tab; Esc no aplica (sin modales); `:focus-visible` siempre presente.
5. **Tema**: cambiar `prefers-color-scheme` en DevTools y verificar override. Toggle manual también persiste en `localStorage`.
6. **Idioma**: toggle ES↔EN actualiza todo el copy sin reload; persiste tras refresh.
7. **Motion**: activar `prefers-reduced-motion: reduce` en DevTools y verificar que reveals e easing se desactivan.
8. **Contraste**: usar extensión axe DevTools o Stark. Verificar especialmente texto sobre paneles de vidrio (el riesgo está ahí).
9. **HTML W3C validator**: `https://validator.w3.org/` contra el HTML servido, debe pasar sin errores.
10. **Sin `console.log`** activos; sin `!important`; sin estilos inline (salvo `style={{transform:...}}` dinámico si lo hubiera).

---

## Archivos críticos a crear (orden sugerido de implementación)

1. `index.html` — shell + fonts + CDN SRI + montaje React
2. `src/styles/styles.css` — tokens + glass + base + tipografía
3. `src/data/content.es.js` + `content.en.js` — extraer y traducir copy del PDF
4. `src/components/icons.jsx` — SVGs y diagramas
5. `src/lib/useLang.jsx`, `useReveal.jsx`, `useActiveSection.jsx`
6. `src/components/nav.jsx` + `hero.jsx` + `sections.jsx`
7. `src/app.jsx` — composición final
8. `README.md` — instrucciones de despliegue
