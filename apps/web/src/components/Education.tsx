import { useLang } from '../i18n/language';
import type { NamedEntry } from '../types';

function Stack({ label, items }: { label: string; items: NamedEntry[] }) {
  return (
    <div className="reveal">
      <h4 className="stack-label">▸ {label}</h4>
      {items.map((e) => (
        <div className="stack-item" key={e.id}>
          <div className="a">{e.title}</div>
          <div className="b">{e.meta}</div>
        </div>
      ))}
    </div>
  );
}

export function Education() {
  const { c } = useLang();
  const { head, eduLabel, certLabel, langLabel, education, certifications, languages } =
    c.education;

  return (
    <section id="education">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-id">{head.id}</span>
          <span className="sec-title">{head.title}</span>
          {head.note && <span className="sec-note">{head.note}</span>}
        </div>
        <div className="three">
          <Stack label={eduLabel} items={education} />
          <Stack label={certLabel} items={certifications} />
          <Stack label={langLabel} items={languages} />
        </div>
      </div>
    </section>
  );
}
