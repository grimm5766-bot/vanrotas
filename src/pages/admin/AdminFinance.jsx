import { CreditCard, WalletCards } from "lucide-react";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { MetricCard } from "../../components/MetricCard.jsx";
import { PaymentRow } from "../../components/PaymentRow.jsx";
import { useAppData } from "../../data/useAppData.js";

export function AdminFinance() {
  const { data } = useAppData();
  const payments = data?.payments ?? [];

  return (
    <div className="screen-stack">
      <div className="metric-grid metric-grid--two">
        <MetricCard label="Receita" value="—" helper="Sem dados" tone="green" />
        <MetricCard label="Em aberto" value="—" helper="Sem dados" tone="red" />
      </div>

      <Card>
        <SectionLabel>Pagamentos</SectionLabel>
        <h2>Situação financeira</h2>
        {payments.length ? (
          <div className="list-shell">
            {payments.map((payment, index, list) => (
              <PaymentRow key={payment.id} payment={payment} isLast={index === list.length - 1} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Pagamento não configurado"
            description="As movimentações aparecerão após a configuração financeira."
            icon={CreditCard}
          />
        )}
      </Card>

      <Card>
        <SectionLabel>Atividade</SectionLabel>
        <EmptyState title="Nenhuma atividade cadastrada" icon={WalletCards} compact />
      </Card>
    </div>
  );
}
