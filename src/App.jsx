import { Navigate, Route, Routes } from "react-router-dom";
import { RequireAuth } from "./auth/RequireAuth.jsx";
import { useAuth } from "./auth/useAuth.js";
import { getHomePath } from "./auth/rolePaths.js";
import { AppLayout } from "./components/AppLayout.jsx";
import { AdminConfig } from "./pages/admin/AdminConfig.jsx";
import { AdminDashboard } from "./pages/admin/AdminDashboard.jsx";
import { AdminFinance } from "./pages/admin/AdminFinance.jsx";
import { AdminFleet } from "./pages/admin/AdminFleet.jsx";
import { LoginPage } from "./pages/auth/LoginPage.jsx";
import { RegisterPage } from "./pages/auth/RegisterPage.jsx";
import { DriverHome } from "./pages/driver/DriverHome.jsx";
import { DriverMap } from "./pages/driver/DriverMap.jsx";
import { DriverPassengers } from "./pages/driver/DriverPassengers.jsx";
import { PassengerPayments } from "./pages/passenger/PassengerPayments.jsx";
import { PassengerProfile } from "./pages/passenger/PassengerProfile.jsx";
import { PassengerRoute } from "./pages/passenger/PassengerRoute.jsx";
import { PassengerToday } from "./pages/passenger/PassengerToday.jsx";

export default function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/cadastro" element={<RegisterPage />} />
      <Route path="/" element={<Navigate to={user ? getHomePath(user.role) : "/login"} replace />} />

      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route path="/passageiro" element={<Navigate to="/passageiro/hoje" replace />} />
          <Route path="/passageiro/hoje" element={<PassengerToday />} />
          <Route path="/passageiro/rota" element={<PassengerRoute />} />
          <Route path="/passageiro/pagar" element={<PassengerPayments />} />
          <Route path="/passageiro/perfil" element={<PassengerProfile />} />

          <Route path="/motorista" element={<Navigate to="/motorista/inicio" replace />} />
          <Route path="/motorista/inicio" element={<DriverHome />} />
          <Route path="/motorista/mapa" element={<DriverMap />} />
          <Route path="/motorista/passageiros" element={<DriverPassengers />} />

          <Route path="/admin" element={<Navigate to="/admin/painel" replace />} />
          <Route path="/admin/painel" element={<AdminDashboard />} />
          <Route path="/admin/frota" element={<AdminFleet />} />
          <Route path="/admin/financeiro" element={<AdminFinance />} />
          <Route path="/admin/config" element={<AdminConfig />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to={user ? getHomePath(user.role) : "/login"} replace />} />
    </Routes>
  );
}
