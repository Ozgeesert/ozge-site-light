import { useLang } from '../i18n/language';

export function Skills() {
  const { c } = useLang();
  const { head, groups } = c.skills;

  return (
    <section id="skills">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-id">{head.id}</span>
          <span className="sec-title">{head.title}</span>
          <span className="sec-note">{head.note}</span>
        </div>
        <div className="skills-grid">
          {groups.map((g) => (
            <div className="skill-group reveal" key={g.id}>
              <h4>▸ {g.heading}</h4>
              <div className="chips">
                {g.skills.map((s) => (
                  <span className={'chip' + (s.key ? ' key' : '')} key={s.name}>
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
