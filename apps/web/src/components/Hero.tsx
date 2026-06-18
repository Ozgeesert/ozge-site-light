import { useEffect, useState } from 'react';
import { useLang } from '../i18n/language';

export function Hero() {
  const { c } = useLang();
  const { profile, hero } = c;
  const steps = hero.checklist;

  const [step, setStep] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setStep(0);
    const timers = steps.map((_, i) =>
      setTimeout(() => setStep(i + 1), 420 + i * 340),
    );
    const last = setTimeout(
      () => setStep(steps.length + 1),
      420 + steps.length * 340 + 250,
    );
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(last);
    };
  }, [steps]);

  const [first, ...rest] = profile.name.split(' ');
  const ms = ['0.31s', '0.44s', '0.52s', '0.67s'];

  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div className="hero-main">
          <div className="eyebrow">
            <span className="sq">▸</span> {hero.eyebrow}
          </div>
          <h1>
            {first}
            <br />
            <span className="h1-accent">{rest.join(' ')}</span>
          </h1>
          <div className="role">{profile.role}</div>
          <p className="lead">{profile.lead}</p>

          <div className="cta-row">
            <a className="cta primary" href={profile.cv} download>
              <span className="cta-ico">↓</span> {hero.ctaCv}
            </a>
            <a className="cta" href="#contact">
              {hero.ctaContact}
            </a>
            <a className="cta ghost" href={profile.linkedin} target="_blank" rel="noopener">
              {hero.ctaLinkedin} ↗
            </a>
          </div>

          <div className="checklist">
            {steps.map((label, i) => (
              <div key={label} className={'check' + (step > i ? ' on' : '')}>
                <span className="box">✓</span>
                <span>{label}</span>
                <span className="ms">{ms[i] ?? ''}</span>
              </div>
            ))}
            <div className={'final-pass' + (step > steps.length ? ' on' : '')}>
              <span>■</span> {hero.buildPassed}
            </div>
          </div>
        </div>

        <aside className="hero-portrait reveal">
          <figure className="portrait">
            {imgError ? (
              <div className="portrait-fallback" aria-hidden="true">
                <span>ÖB</span>
              </div>
            ) : (
              <img
                src="/ozge.jpg"
                alt={profile.name}
                onError={() => setImgError(true)}
                loading="eager"
              />
            )}
            <span className="portrait-badge">
              <span className="dot" /> {hero.portraitBadge}
            </span>
          </figure>
          <div className="portrait-sign">{hero.signature}</div>
        </aside>
      </div>
    </header>
  );
}
