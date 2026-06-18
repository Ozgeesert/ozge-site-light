import { useLang } from '../i18n/language';

export function Industries() {
  const { c } = useLang();
  const { head, items } = c.industries;

  return (
    <section id="industries">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-id">{head.id}</span>
          <span className="sec-title">{head.title}</span>
          <span className="sec-note">{head.note}</span>
        </div>
        <div className="ind">
          {items.map((it) => (
            <div className="ind-card reveal" key={it.id}>
              <div className="n">{it.code}</div>
              <div className="t">{it.title}</div>
              <div className="s">{it.subtitle}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
