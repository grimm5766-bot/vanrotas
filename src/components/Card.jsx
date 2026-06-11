export function Card({ children, className = "" }) {
  return <section className={`card ${className}`}>{children}</section>;
}

export function SectionLabel({ children }) {
  return <p className="section-label">{children}</p>;
}
