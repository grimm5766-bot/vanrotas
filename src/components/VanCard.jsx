import { MapPin, Timer } from "lucide-react";
import { StatusBadge } from "./StatusBadge.jsx";

export function VanCard({ van, selected = false, onSelect }) {
  const fill =
    van.capacity && van.occupancy !== null
      ? Math.round((van.occupancy / van.capacity) * 100)
      : 0;

  return (
    <button
      className={`van-card ${selected ? "van-card--selected" : ""}`}
      type="button"
      onClick={() => onSelect?.(van)}
    >
      <span className="van-card__top">
        <span>
          <strong>{van.driverName ?? "Motorista não informado"}</strong>
          <small>{van.plate ?? "Placa não informada"}</small>
        </span>
        {van.status && <StatusBadge status={van.status} compact />}
      </span>

      <span className="van-card__route">
        <MapPin size={15} aria-hidden="true" />
        {van.routeName ?? "Rota não informada"}
      </span>

      <span className="progress-meter" aria-label={`${fill}% de ocupação`}>
        <span style={{ width: `${fill}%` }} />
      </span>

      <span className="van-card__bottom">
        <small>
          {van.occupancy ?? "—"}/{van.capacity ?? "—"} passageiros
        </small>
        <small>
          <Timer size={14} aria-hidden="true" />
          {van.updatedAt ? `Atualizado ${van.updatedAt}` : "Sem atualização"}
        </small>
      </span>
    </button>
  );
}
