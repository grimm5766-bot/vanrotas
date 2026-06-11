import { useState } from "react";
import { CreditCard, MapPinned, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { PassengerRow } from "../../components/PassengerRow.jsx";
import { useAppData } from "../../data/useAppData.js";

export function PassengerToday() {
  const { data } = useAppData();
  const [answer, setAnswer] = useState(null);
  const route = data?.passengerRoute ?? null;
  const payment = data?.passengerPayment ?? null;
  const passengers = data?.passengers ?? [];
  const canConfirm = Boolean(route);

  return (
    <div className="screen-stack">
      <Card className="confirmation-card">
        <SectionLabel>Confirmação de presença</SectionLabel>
        {canConfirm ? (
          <h2>Você vai embarcar?</h2>
        ) : (
          <EmptyState
            title="Nenhuma atividade cadastrada"
            description="A confirmação será liberada quando houver uma rota programada."
            compact
          />
        )}
        <div className="segmented-actions" role="group" aria-label="Confirmação de presença">
          <button
            className={answer === "nao" ? "selected muted" : "muted"}
            type="button"
            onClick={() => setAnswer("nao")}
            disabled={!canConfirm}
          >
            Não vou
          </button>
          <button
            className={answer === "vou" ? "selected primary" : "primary"}
            type="button"
            onClick={() => setAnswer("vou")}
            disabled={!canConfirm}
          >
            Vou
          </button>
        </div>
      </Card>

      <div className="info-grid">
        <Card className="compact-card">
          <SectionLabel>Pagamento</SectionLabel>
          {payment ? (
            <>
              <h3>{payment.status ?? "Status não informado"}</h3>
              <p>{payment.dueDate ?? "Vencimento não informado"}</p>
            </>
          ) : (
            <EmptyState title="Pagamento não configurado" description="" icon={CreditCard} compact />
          )}
        </Card>
        <Card className="compact-card">
          <SectionLabel>Rota</SectionLabel>
          {route ? (
            <>
              <h3>{route.name}</h3>
              <p>{route.cutoffTime ? `Corte às ${route.cutoffTime}` : "Horário de corte não informado"}</p>
            </>
          ) : (
            <EmptyState title="Nenhuma rota cadastrada" description="" icon={MapPinned} compact />
          )}
        </Card>
      </div>

      <Card>
        <div className="card-title-row">
          <div>
            <SectionLabel>Passageiro</SectionLabel>
            <h2>Sequência da van</h2>
          </div>
          <Link className="text-link" to="/passageiro/rota">
            <MapPinned size={16} aria-hidden="true" />
            Ver mapa
          </Link>
        </div>
        {passengers.length ? (
          <div className="list-shell">
            {passengers.slice(0, 3).map((passenger, index, list) => (
              <PassengerRow key={passenger.id} passenger={passenger} isLast={index === list.length - 1} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nenhum passageiro adicionado"
            description="A sequência aparecerá quando houver passageiros na rota."
            icon={UsersRound}
          />
        )}
      </Card>
    </div>
  );
}
