import { BatteryFull, Wifi } from "lucide-react";
import { useClock } from "../../../hooks/useClock.js";

export function AuthShell({ children, title, subtitle }) {
  const time = useClock();

  return (
    <main className="app-background">
      <div className="app-stage">
        <section className="mobile-device auth-device" aria-label="VanRotas">
          <div className="status-bar" aria-hidden="true">
            <span>{time}</span>
            <span className="status-bar__icons">
              <Wifi size={14} />
              <BatteryFull size={16} />
            </span>
          </div>

          <header className="app-hero auth-hero">
            <div>
              <p>VanRotas</p>
              <h1>{title}</h1>
              <span>{subtitle}</span>
            </div>
          </header>

          <div className="auth-scroll">
            <section className="card auth-card">{children}</section>
          </div>
        </section>
      </div>
    </main>
  );
}
