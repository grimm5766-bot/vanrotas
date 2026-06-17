import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { LockKeyhole, Mail } from "lucide-react";
import { useAuth } from "../../auth/useAuth.js";
import { getHomePath } from "../../auth/rolePaths.js";
import { AuthShell } from "./components/AuthShell.jsx";

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  if (user) {
    return <Navigate to={getHomePath(user.role)} replace />;
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const loggedUser = login(form);
      const redirectTo = location.state?.from?.pathname || getHomePath(loggedUser.role);
      navigate(redirectTo, { replace: true });
    } catch (loginError) {
      setError(loginError.message);
    }
  }

  return (
    <AuthShell title="Entrar" subtitle="Acesse sua conta VanRotas.">
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          <span>E-mail</span>
          <div className="input-shell">
            <Mail size={18} aria-hidden="true" />
            <input
              autoComplete="email"
              inputMode="email"
              name="email"
              onChange={updateField}
              placeholder="seu@email.com"
              type="email"
              value={form.email}
            />
          </div>
        </label>

        <label>
          <span>Senha</span>
          <div className="input-shell">
            <LockKeyhole size={18} aria-hidden="true" />
            <input
              autoComplete="current-password"
              name="password"
              onChange={updateField}
              placeholder="Sua senha"
              type="password"
              value={form.password}
            />
          </div>
        </label>

        {error && <p className="form-error">{error}</p>}

        <button className="command-button command-button--primary" type="submit">
          Entrar
        </button>
      </form>

      <p className="auth-switch">
        Não tem conta? <Link to="/cadastro">Criar cadastro</Link>
      </p>
    </AuthShell>
  );
}
