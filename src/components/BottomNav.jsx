import { NavLink } from "react-router-dom";

export function BottomNav({ items }) {
  return (
    <nav className="bottom-nav" aria-label="Navegação principal">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "active" : "")}>
          <span>
            <Icon size={18} aria-hidden="true" />
          </span>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
