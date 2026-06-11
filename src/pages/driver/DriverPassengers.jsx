import { useMemo, useState } from "react";
import { UsersRound } from "lucide-react";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { PassengerRow } from "../../components/PassengerRow.jsx";
import { useAppData } from "../../data/useAppData.js";

const filters = [
  { label: "Todos", value: "todos" },
  { label: "Confirmados", value: "confirmado" },
  { label: "Pendentes", value: "pendente" },
];

export function DriverPassengers() {
  const { data } = useAppData();
  const passengers = data?.passengers;
  const [filter, setFilter] = useState("todos");
  const visiblePassengers = useMemo(
    () => {
      const availablePassengers = passengers ?? [];
      return filter === "todos"
        ? availablePassengers
        : availablePassengers.filter((passenger) => passenger.status === filter);
    },
    [filter, passengers]
  );

  return (
    <div className="screen-stack">
      <Card>
        <div className="card-title-row">
          <div>
            <SectionLabel>Passageiros</SectionLabel>
            <h2>Lista de embarque</h2>
          </div>
        </div>

        <div className="filter-pills" role="group" aria-label="Filtrar passageiros">
          {filters.map((item) => (
            <button
              key={item.value}
              className={filter === item.value ? "active" : ""}
              type="button"
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {visiblePassengers.length ? (
          <div className="list-shell">
            {visiblePassengers.map((passenger, index, list) => (
              <PassengerRow key={passenger.id} passenger={passenger} isLast={index === list.length - 1} />
            ))}
          </div>
        ) : (
          <EmptyState title="Nenhum passageiro adicionado" icon={UsersRound} />
        )}
      </Card>
    </div>
  );
}
