import SectionTitle from "./SectionTitle.jsx";

export default function Education({ title, items }) {
  return (
    <section className="card">
      <SectionTitle num="06">{title}</SectionTitle>
      <div className="edu">
        {items.map((e) => (
          <div className="edu__item" key={e.title}>
            <div>
              <h3 className="edu__title">
                {e.link ? (
                  <a href={e.link} target="_blank" rel="noopener">
                    {e.title}
                  </a>
                ) : (
                  e.title
                )}
              </h3>
              <p className="text-muted">{e.subtitle}</p>
            </div>
            {e.period && (
              <span className={e.highlight ? "badge badge--accent" : "badge"}>{e.period}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
