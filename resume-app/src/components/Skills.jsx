import SectionTitle from "./SectionTitle.jsx";

export default function Skills({ title, skills }) {
  return (
    <section className="card">
      <SectionTitle num="01">{title}</SectionTitle>
      <ul className="skills">
        {skills.map((s) => (
          <li className="skill" style={{ "--level": `${s.level}%` }} key={s.name}>
            <div className="skill__head">
              <span>{s.name}</span>
              <span className="skill__pct">{s.level}%</span>
            </div>
            <div className="progress">
              <span
                className={
                  s.color === "orange" ? "progress__bar progress__bar--orange" : "progress__bar"
                }
              ></span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
