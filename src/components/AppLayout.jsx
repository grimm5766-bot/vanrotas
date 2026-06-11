import { Outlet } from "react-router-dom";
import {
  BarChart3,
  BatteryFull,
  BusFront,
  CalendarCheck,
  CreditCard,
  Home,
  MapPinned,
  Route,
  Settings,
  UserRound,
  UsersRound,
  Wifi,
} from "lucide-react";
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

  return (
    <header className="app-hero">
      <div>
        <p>{meta.eyebrow}</p>
        <h1>{meta.title}</h1>
        <span>{meta.subtitle}</span>
      </div>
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
