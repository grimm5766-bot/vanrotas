import { ShieldCheck, UserRound } from "lucide-react";
import { Card, SectionLabel } from "../../components/Card.jsx";
import { EmptyState } from "../../components/EmptyState.jsx";
import { StatusBadge } from "../../components/StatusBadge.jsx";
import { useAppData } from "../../data/useAppData.js";

export function PassengerProfile() {
  const { data } = useAppData();
  const profile = data?.profile ?? null;

  return (
    <div className="screen-stack">
      <Card className="profile-card">
        <SectionLabel>Perfil</SectionLabel>
        {profile ? (
          <>
            <h2>{profile.name ?? "Nome não informado"}</h2>
            <article>
              <div>
                <strong>Passageiro</strong>
                <span>{profile.routeName ?? "Rota não informada"}</span>
              </div>
              {profile.status && <StatusBadge status={profile.status} compact />}
            </article>
            <article>
              <div>
                <strong>Responsável</strong>
                <span>{profile.guardianName ?? "Não informado"}</span>
              </div>
            </article>
          </>
        ) : (
          <EmptyState title="Perfil não configurado" icon={UserRound} />
        )}
      </Card>

      <Card className="profile-card">
        <SectionLabel>Autorização</SectionLabel>
        <EmptyState
          title="Nenhuma autorização cadastrada"
          description="A situação de embarque aparecerá após a configuração do perfil."
          icon={ShieldCheck}
          compact
        />
      </Card>
    </div>
  );
}
