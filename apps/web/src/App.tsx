import { useReveal } from './hooks/useReveal';
import { useLang } from './i18n/language';
import { TopBar } from './components/TopBar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Results } from './components/Results';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Industries } from './components/Industries';
import { Education } from './components/Education';
import { Contact } from './components/Contact';

export default function App() {
  const { c, lang } = useLang();

  // Re-key the tree on language change so reveal animations and the hero
  // checklist replay cleanly for the freshly-swapped content.
  const ref = useReveal<HTMLDivElement>([lang]);

  return (
    <div ref={ref} key={lang}>
      <TopBar />
      <Hero />
      <About />
      <Results />
      <Skills />
      <Experience />
      <Industries />
      <Education />
      <Contact />

      <footer>
        <div className="wrap foot">
          <span>© {new Date().getFullYear()} {c.profile.name}</span>
          <span>{c.footer}</span>
        </div>
      </footer>
    </div>
  );
}
