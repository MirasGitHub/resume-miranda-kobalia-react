import SectionTitle from "./SectionTitle.jsx";

export default function Certificates({ title, items }) {
  return (
    <section className="card">
      <SectionTitle num="03">{title}</SectionTitle>
      <div className="edu">
        {items.map((c) => (
          <div className="edu__item" key={c.title}>
            <div>
              <h3 className="edu__title">{c.title}</h3>
              <p className="text-muted">{c.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
