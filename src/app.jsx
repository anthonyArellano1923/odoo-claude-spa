import { useTheme } from './lib/useTheme.jsx';
import { useLang } from './lib/useLang.jsx';
import { useActiveSection } from './lib/useActiveSection.jsx';
import { Nav } from './components/nav.jsx';
import { Hero } from './components/hero.jsx';
import {
  SectionArchitecture,
  SectionEdiciones,
  SectionAutomatizacion,
  SectionStudio,
  SectionIaNativa,
  SectionClaude,
  SectionMCP,
  Footer,
} from './components/sections.jsx';

const SECTION_IDS = [
  'arquitectura',
  'ediciones',
  'automatizacion',
  'studio',
  'ia-nativa',
  'claude',
  'mcp',
];

export default function App() {
  const { theme, toggle: toggleTheme } = useTheme();
  const { lang, content, toggleLang } = useLang();
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <>
      {/* Ambient blobs — must sit behind everything */}
      <div className="ambient" aria-hidden="true">
        <div className="ambient__blob ambient__blob--1" />
        <div className="ambient__blob ambient__blob--2" />
      </div>

      <Nav
        content={content}
        theme={theme}
        onThemeToggle={toggleTheme}
        lang={lang}
        onLangToggle={toggleLang}
        activeSection={activeSection}
      />

      <main id="main" tabIndex="-1">
        <Hero content={content} />
        <SectionArchitecture content={content} />
        <SectionEdiciones content={content} />
        <SectionAutomatizacion content={content} />
        <SectionStudio content={content} />
        <SectionIaNativa content={content} />
        <SectionClaude content={content} />
        <SectionMCP content={content} />
      </main>

      <Footer content={content} />
    </>
  );
}
