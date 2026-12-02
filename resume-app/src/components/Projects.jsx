import SectionTitle from "./SectionTitle.jsx";

export default function Projects({ title, projects }) {
  return (
    <section className="card">
      <SectionTitle num="05">{title}</SectionTitle>
      <div className="projects">
        {projects.map((p) => (
          <article className={p.wide ? "project project--wide" : "project"} key={p.title}>
            <span className={`project__type text-${p.color}`}>{p.type}</span>
            <h3 className="project__title">{p.title}</h3>
            <p className="project__desc">{p.description}</p>
            {p.link && (
              <a
                className="project__desc text-accent"
                href={p.link}
                target="_blank"
                rel="noopener"
              >
                {p.link.replace(/^https?:\/\//, "")}
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
