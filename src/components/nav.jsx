import { ThemeToggle } from './theme-toggle.jsx';
import { LangToggle } from './lang-toggle.jsx';

export function Nav({ content, theme, onThemeToggle, lang, onLangToggle, activeSection }) {
  const { nav } = content;

  return (
    <header>
      <nav className="nav glass glass--strong" aria-label="Navegación principal">
        <div className="nav__inner">
          <a href="#" className="nav__brand" aria-label="Inicio">
            {nav.brand}<span>{nav.brandAccent}</span>
          </a>

          <ul className="nav__links" role="list">
            {nav.links.map(({ href, label }) => {
              const sectionId = href.replace('#', '');
              return (
                <li key={href}>
                  <a
                    href={href}
                    className={`nav__link${activeSection === sectionId ? ' nav__link--active' : ''}`}
                    aria-current={activeSection === sectionId ? 'true' : undefined}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav__controls">
            <LangToggle lang={lang} onToggle={onLangToggle} />
            <ThemeToggle
              theme={theme}
              onToggle={onThemeToggle}
              label={nav.themeLabel}
            />
          </div>
        </div>
      </nav>
    </header>
  );
}
