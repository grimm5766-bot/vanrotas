const STATUS_COLORS = {
  "Ao vivo": ["#dcfce7", "#15803d", "#22c55e"],
  "Em rota": ["#dbeafe", "#1d4ed8", "#2563eb"],
  Disponível: ["#dcfce7", "#15803d", "#22c55e"],
  Manutenção: ["#fef3c7", "#92400e", "#f59e0b"],
  confirmado: ["#dcfce7", "#15803d", "#22c55e"],
  pendente: ["#fef3c7", "#92400e", "#f59e0b"],
  ausente: ["#fee2e2", "#991b1b", "#ef4444"],
  "Em dia": ["#dcfce7", "#15803d", "#22c55e"],
  Vencido: ["#fee2e2", "#991b1b", "#ef4444"],
  Ativo: ["#e0f2fe", "#0369a1", "#0ea5e9"],
};

const DEFAULT_STATUS = ["#f3f4f6", "#475569", "#94a3b8"];

export function StatusBadge({ status, compact = false }) {
  const [background, color, dot] = STATUS_COLORS[status] || DEFAULT_STATUS;

  return (
    <span
      className={`status-badge ${compact ? "status-badge--compact" : ""}`}
      style={{
        "--badge-background": background,
        "--badge-color": color,
        "--badge-dot": dot,
      }}
    >
      <span />
      {status}
    </span>
  );
}
