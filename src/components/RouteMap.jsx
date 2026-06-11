import { MapPinned } from "lucide-react";
import { EmptyState } from "./EmptyState.jsx";

export function RouteMap({ route = null, compact = false }) {
  const hasRoute = Boolean(route?.stops?.length);

  return (
    <section className={`route-map ${compact ? "route-map--compact" : ""}`} aria-label="Mapa da rota">
      <div className="route-map__grid" />
      {!hasRoute && (
        <div className="route-map__empty">
          <EmptyState
            title="Nenhuma rota cadastrada"
            description="O mapa será exibido quando uma rota estiver disponível."
            icon={MapPinned}
            compact={compact}
          />
        </div>
      )}
    </section>
  );
}
