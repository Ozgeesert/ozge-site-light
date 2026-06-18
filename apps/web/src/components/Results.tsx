import { useLang } from '../i18n/language';

export function Results() {
  const { c } = useLang();
  const { head, stats } = c.results;

  return (
    <section id="results">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-id">{head.id}</span>
          <span className="sec-title">{head.title}</span>
          <span className="sec-note">{head.note}</span>
        </div>
        <div className="results">
          {stats.map((s) => (
            <div className="assert reveal" key={s.id}>
              <div className="tag">✓ {s.tag}</div>
              <div className="num">{s.value}</div>
              <div className="desc">{s.desc}</div>
              <div className="src">// {s.source}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
