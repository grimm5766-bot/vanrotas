import { Settings } from "lucide-react";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { useAppData } from "../../data/useAppData.js";

export function AdminConfig() {
  const { data } = useAppData();
  const settings = data?.adminSettings ?? null;

  return (
    <div className="screen-stack">
      <Card className="profile-card">
        <SectionLabel>Configurações</SectionLabel>
        {settings ? (
          <div>{settings.name}</div>
        ) : (
          <EmptyState
            title="Configuração não cadastrada"
            description="Os dados da operação serão exibidos quando forem configurados."
            icon={Settings}
          />
        )}
      </Card>
    </div>
  );
}
