import { Activity, BusFront, CreditCard, UsersRound } from "lucide-react";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { MetricCard } from "../../components/MetricCard.jsx";
import { PaymentRow } from "../../components/PaymentRow.jsx";
import { VanCard } from "../../components/VanCard.jsx";
import { useAppData } from "../../data/useAppData.js";

const EMPTY_METRICS = [
  { id: "fleet", label: "Frota", value: "—", helper: "Sem dados", tone: "blue" },
  { id: "passengers", label: "Passageiros", value: "—", helper: "Sem dados", tone: "green" },
  { id: "finance", label: "Financeiro", value: "—", helper: "Sem dados", tone: "red" },
];

export function AdminDashboard() {
  const { data } = useAppData();
  const metrics = data?.adminMetrics?.length ? data.adminMetrics : EMPTY_METRICS;
  const vehicles = data?.vehicles ?? [];
  const payments = data?.payments ?? [];

  return (
    <div className="screen-stack">
      <div className="metric-grid">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} {...metric} />
        ))}
      </div>

      <Card>
        <SectionLabel>Atividade</SectionLabel>
        <h2>Visão geral</h2>
        <EmptyState title="Nenhuma atividade cadastrada" icon={Activity} />
      </Card>

      <Card>
        <SectionLabel>Frota</SectionLabel>
        {vehicles.length ? (
          <VanCard van={vehicles[0]} />
        ) : (
          <EmptyState title="Nenhum veículo cadastrado" icon={BusFront} />
        )}
      </Card>

      <Card>
        <SectionLabel>Financeiro</SectionLabel>
        {payments.length ? (
          <PaymentRow payment={payments[0]} isLast />
        ) : (
          <EmptyState title="Pagamento não configurado" icon={CreditCard} />
        )}
      </Card>

      {!data?.passengers?.length && (
        <Card>
          <SectionLabel>Passageiros</SectionLabel>
          <EmptyState title="Nenhum passageiro adicionado" icon={UsersRound} />
        </Card>
      )}
    </div>
  );
}
