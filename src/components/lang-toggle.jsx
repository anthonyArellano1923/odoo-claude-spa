export function LangToggle({ lang, onToggle }) {
  return (
    <div className="lang-toggle glass glass--pill" role="group" aria-label="Selección de idioma">
      <button
        type="button"
        className={`lang-toggle__btn${lang === 'es' ? ' lang-toggle__btn--active' : ''}`}
        onClick={() => onToggle('es')}
        aria-pressed={lang === 'es'}
        aria-label="Idioma: Español"
      >
        ES
      </button>
      <button
        type="button"
        className={`lang-toggle__btn${lang === 'en' ? ' lang-toggle__btn--active' : ''}`}
        onClick={() => onToggle('en')}
        aria-pressed={lang === 'en'}
        aria-label="Language: English"
      >
        EN
      </button>
    </div>
  );
}
