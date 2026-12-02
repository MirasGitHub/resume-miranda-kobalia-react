export default function SectionTitle({ num, children }) {
  return (
    <h2 className="section-title">
      <span className="section-title__num">{num}</span>
      {children}
    </h2>
  );
}
