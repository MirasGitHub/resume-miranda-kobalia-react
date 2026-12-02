import SectionTitle from "./SectionTitle.jsx";

export default function Tools({ title, tools }) {
  return (
    <section className="card">
      <SectionTitle num="02">{title}</SectionTitle>
      <ul className="tags">
        {tools.map((tool) => (
          <li className="tag" key={tool}>
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
