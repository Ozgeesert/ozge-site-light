import { useLang } from '../i18n/language';

export function TopBar() {
  const { c, lang, setLang } = useLang();

  return (
    <div className="topbar">
      <div className="wrap topbar-inner">
        <div className="build-tag">
          <span className="dot" /> {c.topbarStatus}
        </div>

        <nav className="nav">
          <a href="#about">{c.nav.about}</a>
          <a href="#results">{c.nav.results}</a>
          <a href="#skills">{c.nav.skills}</a>
          <a href="#work">{c.nav.work}</a>
          <a href="#contact">{c.nav.contact}</a>
        </nav>

        <div className="lang" role="group" aria-label="Language">
          <button
            type="button"
            className={'lang-btn' + (lang === 'tr' ? ' on' : '')}
            onClick={() => setLang('tr')}
            aria-pressed={lang === 'tr'}
          >
            TR
          </button>
          <span className="lang-sep">/</span>
          <button
            type="button"
            className={'lang-btn' + (lang === 'en' ? ' on' : '')}
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
        </div>
      </div>
    </div>
  );
}
