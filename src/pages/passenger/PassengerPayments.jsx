import { Barcode, Copy, QrCode } from "lucide-react";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { StatusBadge } from "../../components/StatusBadge.jsx";
import { useAppData } from "../../data/useAppData.js";

export function PassengerPayments() {
  const { data } = useAppData();
  const payment = data?.passengerPayment ?? null;

  return (
    <div className="screen-stack">
      <Card className="payment-summary">
        <SectionLabel>Pagamentos</SectionLabel>
        {payment ? (
          <>
            <h2>{payment.status ?? "Status não informado"}</h2>
            <div className="amount-panel">
              <strong>{payment.amount ?? "—"}</strong>
              <span>{payment.method ?? "Forma de pagamento não informada"}</span>
            </div>
            <div className="due-row">
              <div>
                <strong>Próxima cobrança</strong>
                <span>{payment.dueDate ?? "Vencimento não informado"}</span>
              </div>
              {payment.status && <StatusBadge status={payment.status} compact />}
            </div>
          </>
        ) : (
          <EmptyState
            title="Pagamento não configurado"
            description="As opções de pagamento serão habilitadas após a configuração."
            icon={QrCode}
          />
        )}
      </Card>

      <div className="action-stack">
        <button className="command-button command-button--primary" type="button" disabled={!payment}>
          <QrCode size={18} aria-hidden="true" />
          Pagar via Pix
        </button>
        <button className="command-button" type="button" disabled={!payment}>
          <Barcode size={18} aria-hidden="true" />
          Gerar boleto
        </button>
        <button className="command-button command-button--quiet" type="button" disabled={!payment}>
          <Copy size={18} aria-hidden="true" />
          Copiar código
        </button>
      </div>
    </div>
  );
}
