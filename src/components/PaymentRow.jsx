import { CreditCard } from "lucide-react";
import { StatusBadge } from "./StatusBadge.jsx";

export function PaymentRow({ payment, isLast = false }) {
  return (
    <article className={`list-row payment-row ${isLast ? "list-row--last" : ""}`}>
      <span className="avatar-mark" aria-hidden="true">
        <CreditCard size={17} />
      </span>
      <div className="list-row__content">
        <strong>{payment.passengerName ?? "Passageiro não informado"}</strong>
        <span>{payment.dueDate ? `Vencimento: ${payment.dueDate}` : "Vencimento não informado"}</span>
      </div>
      <div className="payment-row__meta">
        <strong>{payment.amount === null ? "—" : payment.amount}</strong>
        {payment.status && <StatusBadge status={payment.status} compact />}
      </div>
    </article>
  );
}
