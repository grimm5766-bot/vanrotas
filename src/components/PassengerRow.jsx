import { Check, Clock, X } from "lucide-react";

const iconByStatus = {
  confirmado: Check,
  pendente: Clock,
  ausente: X,
};

export function PassengerRow({ passenger, isLast = false }) {
  const Icon = iconByStatus[passenger.status] || Clock;

  return (
    <article className={`list-row ${isLast ? "list-row--last" : ""}`}>
      <span className="stop-number">{passenger.stopOrder ?? "—"}</span>
      <div className="list-row__content">
        <strong>{passenger.name}</strong>
        <span>{passenger.status ?? "Status não informado"}</span>
      </div>
      <div className="list-row__meta">
        <Icon size={15} aria-hidden="true" />
        <strong>{passenger.estimatedTime ?? "—"}</strong>
      </div>
    </article>
  );
}
