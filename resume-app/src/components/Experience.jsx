import SectionTitle from "./SectionTitle.jsx";

export default function Experience({ title, jobs }) {
  return (
    <section className="card">
      <SectionTitle num="04">{title}</SectionTitle>
      <ol className="timeline">
        {jobs.map((job) => (
          <li className="timeline__item" key={job.company}>
            <div className="timeline__head">
              <h3 className="timeline__role">{job.role}</h3>
              <span className="badge badge--accent">{job.period}</span>
            </div>
            <p className="timeline__company">{job.company}</p>
            <ul className="list-dash">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
