import { IconSun, IconMoon } from './icons.jsx';

export function ThemeToggle({ theme, onToggle, label }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isDark}
    >
      <span className={`theme-toggle__icon${isDark ? '' : ' theme-toggle__icon--hidden'}`}>
        <IconMoon />
      </span>
      <span className={`theme-toggle__icon${isDark ? ' theme-toggle__icon--hidden' : ''}`}>
        <IconSun />
      </span>
    </button>
  );
}
