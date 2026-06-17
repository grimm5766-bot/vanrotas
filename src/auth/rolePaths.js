export const ROLE_HOME_PATHS = {
  passageiro: "/passageiro/hoje",
  motorista: "/motorista/inicio",
  admin: "/admin/painel",
};

export function getHomePath(role) {
  return ROLE_HOME_PATHS[role] ?? ROLE_HOME_PATHS.passageiro;
}
