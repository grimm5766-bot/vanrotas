import { ListX, Route } from "lucide-react";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { PassengerRow } from "../../components/PassengerRow.jsx";
import { RouteMap } from "../../components/RouteMap.jsx";
import { useAppData } from "../../data/useAppData.js";

export function PassengerRoute() {
  const { data } = useAppData();
  const route = data?.passengerRoute ?? null;
  const passengers = data?.passengers ?? [];
  const routeStops = route?.stops ?? [];

  return (
    <div className="screen-stack">
      <RouteMap route={route} />

      <Card>
        <div className="card-title-row">
          <div>
            <SectionLabel>Rota</SectionLabel>
            <h2>Chegada estimada</h2>
          </div>
        </div>
        {passengers.length ? (
          <div className="list-shell">
            {passengers.slice(0, 3).map((passenger, index, list) => (
              <PassengerRow key={passenger.id} passenger={passenger} isLast={index === list.length - 1} />
            ))}
          </div>
        ) : (
          <EmptyState title="Nenhuma estimativa disponível" icon={Route} />
        )}
      </Card>

      <Card className="timeline-card">
        <SectionLabel>Paradas</SectionLabel>
        {routeStops.length ? (
          routeStops.map((stop) => (
            <article key={stop.id}>
              <span />
              <div>
                <strong>{stop.label}</strong>
                <small>{stop.status ?? "Status não informado"}</small>
              </div>
              <time>{stop.estimatedTime ?? "—"}</time>
            </article>
          ))
        ) : (
          <EmptyState title="Nenhuma parada cadastrada" icon={ListX} />
        )}
      </Card>
    </div>
  );
}
