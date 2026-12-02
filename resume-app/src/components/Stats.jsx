export default function Stats({ stats }) {
  return (
    <section className="stats">
      {stats.map((s) => (
        <div className="stat card" key={s.label}>
          <span className={`stat__value text-${s.color}`}>{s.value}</span>
          <span className="stat__label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
