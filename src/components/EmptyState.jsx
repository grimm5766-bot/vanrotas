import { Inbox } from "lucide-react";

export function EmptyState({
  title,
  description = "Os dados aparecerão aqui quando forem cadastrados.",
  icon: Icon = Inbox,
  compact = false,
}) {
  return (
    <div className={`empty-state ${compact ? "empty-state--compact" : ""}`} role="status">
      <span className="empty-state__icon">
        <Icon size={compact ? 18 : 22} aria-hidden="true" />
      </span>
      <div>
        <strong>{title}</strong>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
