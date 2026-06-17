import { Outlet, useNavigate } from "react-router-dom";
import {
  BarChart3,
  BatteryFull,
  BusFront,
  CalendarCheck,
  CreditCard,
  Home,
  LogOut,
  MapPinned,
  Route,
  Settings,
  UserRound,
  UsersRound,
  Wifi,
} from "lucide-react";
import { useAuth } from "../auth/useAuth.js";
import { BottomNav } from "./BottomNav.jsx";
import { RoleTabs } from "./RoleTabs.jsx";
import { useRouteMeta } from "../hooks/useRouteMeta.js";
import { useClock } from "../hooks/useClock.js";

const NAV_ITEMS = {
  passageiro: [
    { to: "/passageiro/hoje", label: "Hoje", icon: CalendarCheck },
    { to: "/passageiro/rota", label: "Rota", icon: Route },
    { to: "/passageiro/pagar", label: "Pagar", icon: CreditCard },
    { to: "/passageiro/perfil", label: "Perfil", icon: UserRound },
  ],
  motorista: [
    { to: "/motorista/inicio", label: "Início", icon: Home },
    { to: "/motorista/mapa", label: "Mapa", icon: MapPinned },
    { to: "/motorista/passageiros", label: "Lista", icon: UsersRound },
  ],
  admin: [
    { to: "/admin/painel", label: "Painel", icon: BarChart3 },
    { to: "/admin/frota", label: "Frota", icon: BusFront },
    { to: "/admin/financeiro", label: "Financeiro", icon: CreditCard },
    { to: "/admin/config", label: "Config", icon: Settings },
  ],
};

function StatusBar() {
  const time = useClock();

  return (
    <div className="status-bar" aria-hidden="true">
      <span>{time}</span>
      <span className="status-bar__icons">
        <Wifi size={14} />
        <BatteryFull size={16} />
      </span>
    </div>
  );
}

function Hero() {
  const { meta } = useRouteMeta();
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="app-hero">
      <div>
        <p>{meta.eyebrow}</p>
        <h1>{meta.title}</h1>
        <span>{meta.subtitle}</span>
      </div>
      <button className="hero-action" onClick={handleLogout} title="Sair" type="button">
        <LogOut size={18} aria-hidden="true" />
        <span>Sair</span>
      </button>
    </header>
  );
}

export function AppLayout() {
  const { role } = useRouteMeta();

  return (
    <main className="app-background">
      <div className="app-stage">
        <section className="mobile-device" aria-label="VanRotas">
          <StatusBar />
          <Hero />
          <RoleTabs />
          <div className="screen-scroll">
            <Outlet />
          </div>
          <BottomNav items={NAV_ITEMS[role]} />
        </section>
      </div>
    </main>
  );
}
