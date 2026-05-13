import { useEffect, useRef } from 'react';
import {
  DiagramArchitecture,
  DiagramAIPillars,
  DiagramMCPFlow,
  IconCRM,
  IconSupply,
  IconAccounting,
  IconHR,
  IconMRP,
} from './icons.jsx';

// Utility: single reveal ref
function useRevealRef() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) { el.classList.add('reveal--visible'); return; }
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('reveal--visible'); obs.disconnect(); } },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// Utility: reveal a parent, animate children via CSS delay classes
function RevealWrap({ className = '', children, tag: Tag = 'div' }) {
  const ref = useRevealRef();
  return <Tag ref={ref} className={`reveal ${className}`}>{children}</Tag>;
}

// ============================================================
// SECTION 2 — ARCHITECTURE
// ============================================================
export function SectionArchitecture({ content }) {
  const { arquitectura: d } = content;
  return (
    <section id="arquitectura" className="section" aria-labelledby="sec-arquitectura-title">
      <div className="section__container">
        <RevealWrap>
          <span className="section__label">{d.label}</span>
          <h2 className="section__title" id="sec-arquitectura-title">{d.title}</h2>
          <p className="section__subtitle">{d.subtitle}</p>
        </RevealWrap>

        <RevealWrap>
          <div className="diagram">
            <DiagramArchitecture />
          </div>
        </RevealWrap>

        <RevealWrap>
          <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(10rem, 1fr))' }}>
            {d.stats.map(({ value, label }) => (
              <div key={label} className="glass card" style={{ textAlign: 'center', gap: '0.5rem' }}>
                <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--accent)', lineHeight: 1 }}>{value}</span>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>{label}</span>
              </div>
            ))}
          </div>
        </RevealWrap>

        <RevealWrap>
          <p style={{ color: 'var(--ink-muted)', lineHeight: 1.75, maxWidth: '70ch', marginTop: 'var(--space-8)' }}>
            {d.body}
          </p>
        </RevealWrap>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 3 — COMMUNITY VS ENTERPRISE
// ============================================================
export function SectionEdiciones({ content }) {
  const { ediciones: d } = content;
  return (
    <section id="ediciones" className="section section--alt" aria-labelledby="sec-ediciones-title">
      <div className="section__container">
        <RevealWrap>
          <span className="section__label">{d.label}</span>
          <h2 className="section__title" id="sec-ediciones-title">{d.title}</h2>
          <p className="section__subtitle">{d.subtitle}</p>
        </RevealWrap>

        <RevealWrap>
          <div className="table-wrap glass">
            <table className="table" aria-label={d.title}>
              <thead>
                <tr>
                  <th scope="col">{d.colFeature}</th>
                  <th scope="col">{d.colCommunity}</th>
                  <th scope="col">{d.colEnterprise}</th>
                </tr>
              </thead>
              <tbody>
                {d.rows.map((row) => (
                  <tr key={row.feature}>
                    <td><strong style={{ color: 'var(--ink)' }}>{row.feature}</strong></td>
                    <td>{row.community}</td>
                    <td style={{ color: 'var(--accent)' }}>{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealWrap>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 4 — AUTOMATION CARDS
// ============================================================
const CARD_ICONS = [IconCRM, IconSupply, IconAccounting, IconHR, IconMRP];

export function SectionAutomatizacion({ content }) {
  const { automatizacion: d } = content;
  return (
    <section id="automatizacion" className="section" aria-labelledby="sec-auto-title">
      <div className="section__container">
        <RevealWrap>
          <span className="section__label">{d.label}</span>
          <h2 className="section__title" id="sec-auto-title">{d.title}</h2>
          <p className="section__subtitle">{d.subtitle}</p>
        </RevealWrap>

        <div className="cards-grid">
          {d.cards.map((card, i) => {
            const Icon = CARD_ICONS[i];
            return (
              <RevealWrap key={card.title} className={`reveal--delay-${i + 1}`}>
                <article className="card glass">
                  <div className="card__icon">
                    <Icon />
                  </div>
                  <h3 className="card__title">{card.title}</h3>
                  <p className="card__body">{card.body}</p>
                  <span className="card__tag">{card.tag}</span>
                </article>
              </RevealWrap>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 5 — STUDIO / ACTION ENGINE
// ============================================================
export function SectionStudio({ content }) {
  const { studio: d } = content;
  return (
    <section id="studio" className="section section--alt" aria-labelledby="sec-studio-title">
      <div className="section__container">
        <RevealWrap>
          <span className="section__label">{d.label}</span>
          <h2 className="section__title" id="sec-studio-title">{d.title}</h2>
          <p className="section__subtitle">{d.subtitle}</p>
        </RevealWrap>

        <RevealWrap>
          <div className="table-wrap glass">
            <table className="table" aria-label={d.title}>
              <thead>
                <tr>
                  <th scope="col">{d.colTrigger}</th>
                  <th scope="col">{d.colWhen}</th>
                  <th scope="col">{d.colExample}</th>
                  <th scope="col">{d.colUsecase}</th>
                </tr>
              </thead>
              <tbody>
                {d.rows.map((row) => (
                  <tr key={row.trigger}>
                    <td><strong style={{ color: 'var(--accent)' }}>{row.trigger}</strong></td>
                    <td>{row.when}</td>
                    <td style={{ fontStyle: 'italic', color: 'var(--ink-muted)' }}>{row.example}</td>
                    <td style={{ color: 'var(--ink-muted)' }}>{row.usecase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealWrap>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 6 — ODOO 19 NATIVE AI
// ============================================================
export function SectionIaNativa({ content }) {
  const { iaNativa: d } = content;
  return (
    <section id="ia-nativa" className="section" aria-labelledby="sec-ia-title">
      <div className="section__container">
        <RevealWrap>
          <span className="section__label">{d.label}</span>
          <h2 className="section__title" id="sec-ia-title">{d.title}</h2>
          <p className="section__subtitle">{d.subtitle}</p>
        </RevealWrap>

        <RevealWrap>
          <div className="diagram">
            <DiagramAIPillars />
          </div>
        </RevealWrap>

        <div className="pillars">
          {d.pillars.map((pillar, i) => (
            <RevealWrap key={pillar.number} className={`reveal--delay-${i + 1}`}>
              <div className="pillar glass">
                <span className="pillar__number">{pillar.number}</span>
                <h3 className="pillar__title">{pillar.title}</h3>
                <p className="pillar__body">{pillar.body}</p>
              </div>
            </RevealWrap>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 7 — CLAUDE INTEGRATION
// ============================================================
export function SectionClaude({ content }) {
  const { claude: d } = content;
  return (
    <section id="claude" className="section section--alt" aria-labelledby="sec-claude-title">
      <div className="section__container">
        <RevealWrap>
          <span className="section__label">{d.label}</span>
          <h2 className="section__title" id="sec-claude-title">{d.title}</h2>
          <p className="section__subtitle">{d.subtitle}</p>
        </RevealWrap>

        {/* Modules */}
        <RevealWrap>
          <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(22rem, 1fr))' }}>
            {d.modules.map((mod) => (
              <div key={mod.name} className="glass card">
                <h3 className="card__title" style={{ fontFamily: 'Geist, monospace', fontSize: 'var(--text-body)' }}>
                  <code style={{ color: 'var(--cold)' }}>{mod.name}</code>
                </h3>
                <p className="card__body">{mod.desc}</p>
              </div>
            ))}
          </div>
        </RevealWrap>

        {/* Caching callout */}
        <RevealWrap>
          <div className="glass conclusion" style={{ marginTop: 'var(--space-8)' }}>
            <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'var(--text-h3)', color: 'var(--accent)', marginBottom: 'var(--space-4)' }}>
              {d.caching.title}
            </h3>
            <p style={{ color: 'var(--ink-muted)', maxWidth: '64ch', marginInline: 'auto', lineHeight: 1.7 }}>{d.caching.body}</p>
          </div>
        </RevealWrap>

        {/* Models table */}
        <RevealWrap>
          <div className="table-wrap glass" style={{ marginTop: 'var(--space-8)' }}>
            <table className="table" aria-label="Modelos Claude en Odoo">
              <thead>
                <tr>
                  <th scope="col">{d.colModel}</th>
                  <th scope="col">{d.colTier}</th>
                  <th scope="col">{d.colOdoo}</th>
                  <th scope="col">{d.colContext}</th>
                </tr>
              </thead>
              <tbody>
                {d.models.map((m) => (
                  <tr key={m.model}>
                    <td>
                      <span className="model-row__name">{m.model}</span>
                    </td>
                    <td>{m.tier}</td>
                    <td>{m.odoo}</td>
                    <td>
                      <span className="table__badge table__badge--partial">{m.context}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealWrap>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 8 — MCP & GOVERNANCE
// ============================================================
export function SectionMCP({ content }) {
  const { mcp: d } = content;
  return (
    <section id="mcp" className="section" aria-labelledby="sec-mcp-title">
      <div className="section__container">
        <RevealWrap>
          <span className="section__label">{d.label}</span>
          <h2 className="section__title" id="sec-mcp-title">{d.title}</h2>
          <p className="section__subtitle">{d.subtitle}</p>
        </RevealWrap>

        {/* MCP Flow diagram */}
        <RevealWrap>
          <div className="diagram">
            <DiagramMCPFlow />
          </div>
        </RevealWrap>

        {/* Flow steps */}
        <RevealWrap>
          <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))' }}>
            {d.flowSteps.map((s, i) => (
              <div key={s.step} className="glass card" style={{ gap: 'var(--space-3)' }}>
                <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '2rem', color: 'var(--accent)', opacity: 0.7 }}>{s.step}</span>
                <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'var(--text-lg)', color: 'var(--ink)' }}>{s.label}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </RevealWrap>

        {/* Tools count badge */}
        <RevealWrap>
          <div style={{ display: 'flex', justifyContent: 'center', margin: 'var(--space-8) 0' }}>
            <div className="glass glass--pill" style={{ padding: 'var(--space-4) var(--space-8)', textAlign: 'center' }}>
              <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(2.5rem, 4vw, 4rem)', color: 'var(--accent)', display: 'block', lineHeight: 1 }}>
                {d.toolsCount}
              </span>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>{d.toolsLabel}</span>
            </div>
          </div>
        </RevealWrap>

        {/* Risks table */}
        <RevealWrap>
          <div className="table-wrap glass">
            <table className="table" aria-label="Riesgos y mitigaciones MCP">
              <thead>
                <tr>
                  <th scope="col">{d.colRisk}</th>
                  <th scope="col">{d.colLevel}</th>
                  <th scope="col">{d.colDesc}</th>
                  <th scope="col">{d.colMitigation}</th>
                </tr>
              </thead>
              <tbody>
                {d.risks.map((r) => (
                  <tr key={r.risk}>
                    <td><strong style={{ color: 'var(--ink)' }}>{r.risk}</strong></td>
                    <td>
                      <span className={`risk-badge risk-badge--${r.level === 'Alto' || r.level === 'High' ? 'high' : 'medium'}`}>
                        {r.level}
                      </span>
                    </td>
                    <td style={{ color: 'var(--ink-muted)' }}>{r.description}</td>
                    <td style={{ color: 'var(--ink-muted)' }}>{r.mitigation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealWrap>

        {/* Conclusion */}
        <RevealWrap>
          <blockquote className="conclusion glass">
            <p className="conclusion__quote">"{d.conclusion.quote}"</p>
            <footer className="conclusion__attr">— {d.conclusion.attr}</footer>
          </blockquote>
        </RevealWrap>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
export function Footer({ content }) {
  const { footer: f } = content;
  return (
    <footer className="footer" aria-label="Pie de página">
      <div className="footer__inner">
        <div>
          <p className="footer__brand">{f.brand}<span>{f.brandAccent}</span></p>
          <p className="footer__tagline">{f.tagline}</p>
        </div>

        <nav aria-label="Secciones del sitio">
          <p className="footer__heading">{f.sectionsTitle}</p>
          <ul className="footer__links" role="list">
            {f.sections.map(({ href, label }) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Referencias externas">
          <p className="footer__heading">{f.refsTitle}</p>
          <ul className="footer__links" role="list">
            {f.refs.map(({ href, label }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer__bottom">
        <span>{f.credit}</span>
        <span>{f.copy}</span>
      </div>
    </footer>
  );
}
