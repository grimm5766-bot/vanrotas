import { NavLink } from "react-router-dom";
import { useRouteMeta } from "../hooks/useRouteMeta.js";

export function RoleTabs() {
  const { role, roleMeta } = useRouteMeta();

  return (
    <nav className="role-tabs" aria-label="Selecionar perfil">
      {Object.entries(roleMeta).map(([key, item]) => (
        <NavLink
          key={key}
          to={item.basePath}
          className={key === role ? "active" : ""}
          aria-current={key === role ? "page" : undefined}
        >
          {item.roleLabel}
        </NavLink>
      ))}
    </nav>
  );
}
