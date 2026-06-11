import { Navigation, Play, Route, UsersRound } from "lucide-react";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { PassengerRow } from "../../components/PassengerRow.jsx";
import { RouteMap } from "../../components/RouteMap.jsx";
import { StatusBadge } from "../../components/StatusBadge.jsx";
import { useAppData } from "../../data/useAppData.js";

export function DriverHome() {
  const { data } = useAppData();
  const trip = data?.driverTrip ?? null;
  const route = data?.passengerRoute ?? null;
  const passengers = data?.passengers ?? [];
  const canStart = Boolean(trip && route);

  return (
    <div className="screen-stack">
      <Card className="driver-trip-card">
        <div className="card-title-row">
          <div>
            <SectionLabel>Corrida</SectionLabel>
            <h2>{trip?.routeName ?? "Nenhuma corrida cadastrada"}</h2>
          </div>
          {trip?.isActive && <StatusBadge status="Em rota" compact />}
        </div>
        {trip?.nextStop ? (
          <div className="driver-next-stop">
            <span>Próxima parada</span>
            <strong>{trip.nextStop.label}</strong>
            <small>{trip.nextStop.estimatedTime ?? "Horário não informado"}</small>
          </div>
        ) : (
          <EmptyState
            title="Nenhuma atividade cadastrada"
            description="A próxima parada aparecerá quando uma corrida for programada."
            icon={Route}
          />
        )}
      </Card>

      <RouteMap route={route} compact />

      <Card>
        <SectionLabel>Sequência da rota</SectionLabel>
        {passengers.length ? (
          <div className="list-shell">
            {passengers.map((passenger, index, list) => (
              <PassengerRow key={passenger.id} passenger={passenger} isLast={index === list.length - 1} />
            ))}
          </div>
        ) : (
          <EmptyState title="Nenhum passageiro adicionado" icon={UsersRound} />
        )}
      </Card>

      <button className="command-button command-button--primary" type="button" disabled={!canStart}>
        <Play size={18} aria-hidden="true" />
        Iniciar corrida
      </button>

      <button className="command-button" type="button" disabled={!route}>
        <Navigation size={18} aria-hidden="true" />
        Abrir navegação
      </button>
    </div>
  );
}
