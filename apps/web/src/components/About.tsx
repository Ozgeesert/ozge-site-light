import { useLang } from '../i18n/language';

/** Renders **bold** spans inside a paragraph string. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function About() {
  const { c } = useLang();
  const { head, paragraphs, meta } = c.about;

  return (
    <section id="about">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-id">{head.id}</span>
          <span className="sec-title">{head.title}</span>
          <span className="sec-note">{head.note}</span>
        </div>
        <div className="about-grid">
          <div className="about reveal">
            {paragraphs.map((p, i) => (
              <p key={i}>
                <RichText text={p} />
              </p>
            ))}
          </div>
          <div className="meta-card reveal">
            {meta.map(([k, v]) => (
              <div className="meta-row" key={k}>
                <span className="k">{k}</span>
                <span className="v">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
