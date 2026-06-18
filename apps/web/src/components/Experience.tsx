import { useLang } from '../i18n/language';

export function Experience() {
  const { c } = useLang();
  const { head, jobs, nowLabel } = c.experience;

  return (
    <section id="work">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-id">{head.id}</span>
          <span className="sec-title">{head.title}</span>
          <span className="sec-note">{head.note}</span>
        </div>
        <div className="tl">
          {jobs.map((j) => (
            <div className={'job reveal' + (j.soft ? ' soft' : '')} key={j.id}>
              <span className="node" />
              <div className="when">
                {j.period}
                {j.live && <span className="now">● {nowLabel}</span>}
              </div>
              <h3>{j.role}</h3>
              <div className="org">{j.org}</div>
              <ul>
                {j.highlights.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
