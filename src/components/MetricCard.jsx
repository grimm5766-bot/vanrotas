import { SectionLabel } from "./Card.jsx";

export function MetricCard({ label, value, helper, tone = "blue" }) {
  return (
    <article className={`metric-card metric-card--${tone}`}>
      <SectionLabel>{label}</SectionLabel>
      <strong>{value}</strong>
      <span>{helper}</span>
    </article>
  );
}
