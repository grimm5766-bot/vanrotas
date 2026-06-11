import { ListX, Navigation2, Radio } from "lucide-react";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { RouteMap } from "../../components/RouteMap.jsx";
import { useAppData } from "../../data/useAppData.js";

export function DriverMap() {
  const { data } = useAppData();
  const trip = data?.driverTrip ?? null;
  const route = data?.passengerRoute ?? null;
  const routeStops = route?.stops ?? [];

  return (
    <div className="screen-stack">
      <RouteMap route={route} />

      <Card className="driver-map-status">
        <SectionLabel>Rastreamento</SectionLabel>
        {trip?.isActive ? (
          <div>
            <Radio size={22} aria-hidden="true" />
            <strong>Rastreamento ativo</strong>
            <span>A posição será exibida enquanto a corrida estiver ativa.</span>
          </div>
        ) : (
          <EmptyState
            title="Nenhum rastreamento ativo"
            description="Inicie uma corrida cadastrada para habilitar a localização."
            icon={Radio}
          />
        )}
      </Card>

      <Card className="timeline-card">
        <SectionLabel>Roteiro</SectionLabel>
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

      <button className="command-button command-button--primary" type="button" disabled={!trip?.isActive}>
        <Navigation2 size={18} aria-hidden="true" />
        Centralizar van
      </button>
    </div>
  );
}
