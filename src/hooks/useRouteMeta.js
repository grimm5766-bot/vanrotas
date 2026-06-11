import { useLocation } from "react-router-dom";

const ROLE_META = {
  passageiro: {
    basePath: "/passageiro/hoje",
    roleLabel: "Passageiro",
    eyebrow: "VanRotas",
    title: "Área do passageiro",
    subtitle: "Nenhuma atividade cadastrada.",
  },
  motorista: {
    basePath: "/motorista/inicio",
    roleLabel: "Motorista",
    eyebrow: "VanRotas",
    title: "Área do motorista",
    subtitle: "Nenhuma corrida cadastrada.",
  },
  admin: {
    basePath: "/admin/painel",
    roleLabel: "Admin",
    eyebrow: "VanRotas",
    title: "Painel administrativo",
    subtitle: "Nenhuma atividade cadastrada.",
  },
};

export function getRoleFromPath(pathname) {
  if (pathname.startsWith("/motorista")) return "motorista";
  if (pathname.startsWith("/admin")) return "admin";
  return "passageiro";
}

export function useRouteMeta() {
  const location = useLocation();
  const role = getRoleFromPath(location.pathname);

  return {
    role,
    meta: ROLE_META[role],
    roleMeta: ROLE_META,
  };
}
