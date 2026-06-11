import { useState } from "react";
import { BusFront } from "lucide-react";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { VanCard } from "../../components/VanCard.jsx";
import { useAppData } from "../../data/useAppData.js";

export function AdminFleet() {
  const { data } = useAppData();
  const vehicles = data?.vehicles ?? [];
  const [selectedId, setSelectedId] = useState(null);
  const selectedVehicle = vehicles.find((vehicle) => vehicle.id === selectedId) ?? vehicles[0] ?? null;

  return (
    <div className="screen-stack">
      <Card className="fleet-summary">
        <SectionLabel>Frota</SectionLabel>
        {selectedVehicle ? (
          <>
            <h2>{selectedVehicle.driverName ?? "Motorista não informado"}</h2>
            <p>{selectedVehicle.routeName ?? "Rota não informada"}</p>
            <div className="fleet-summary__numbers">
              <span>
                <strong>{selectedVehicle.occupancy ?? "—"}</strong>
                passageiros
              </span>
              <span>
                <strong>{selectedVehicle.capacity ?? "—"}</strong>
                lugares
              </span>
              <span>
                <strong>{selectedVehicle.updatedAt ?? "—"}</strong>
                atualização
              </span>
            </div>
          </>
        ) : (
          <EmptyState
            title="Nenhum veículo cadastrado"
            description="Os veículos da operação aparecerão aqui."
            icon={BusFront}
          />
        )}
      </Card>

      {vehicles.length > 0 && (
        <div className="van-list">
          {vehicles.map((vehicle) => (
            <VanCard
              key={vehicle.id}
              van={vehicle}
              selected={selectedVehicle?.id === vehicle.id}
              onSelect={(item) => setSelectedId(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
