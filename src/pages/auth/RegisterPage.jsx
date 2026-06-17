import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, UserRound } from "lucide-react";
import { useAuth } from "../../auth/useAuth.js";
import { getHomePath } from "../../auth/rolePaths.js";
import { AuthShell } from "./components/AuthShell.jsx";

const roles = [
  { value: "passageiro", label: "Passageiro" },
  { value: "motorista", label: "Motorista" },
  { value: "admin", label: "Admin" },
];

export function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "passageiro",
  });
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

    if (form.password !== form.confirmPassword) {
      setError("As senhas não conferem.");
      return;
    }

    try {
      const createdUser = register(form);
      navigate(getHomePath(createdUser.role), { replace: true });
    } catch (registerError) {
      setError(registerError.message);
    }
  }

  return (
    <AuthShell title="Criar conta" subtitle="Cadastre seu acesso ao VanRotas.">
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          <span>Nome</span>
          <div className="input-shell">
            <UserRound size={18} aria-hidden="true" />
            <input
              autoComplete="name"
              name="name"
              onChange={updateField}
              placeholder="Seu nome"
              type="text"
              value={form.name}
            />
          </div>
        </label>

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

        <div className="role-choice" role="radiogroup" aria-label="Tipo de conta">
          {roles.map((role) => (
            <button
              aria-checked={form.role === role.value}
              className={form.role === role.value ? "active" : ""}
              key={role.value}
              onClick={() => setForm((current) => ({ ...current, role: role.value }))}
              role="radio"
              type="button"
            >
              {role.label}
            </button>
          ))}
        </div>

        <label>
          <span>Senha</span>
          <div className="input-shell">
            <LockKeyhole size={18} aria-hidden="true" />
            <input
              autoComplete="new-password"
              name="password"
              onChange={updateField}
              placeholder="Mínimo 6 caracteres"
              type="password"
              value={form.password}
            />
          </div>
        </label>

        <label>
          <span>Confirmar senha</span>
          <div className="input-shell">
            <LockKeyhole size={18} aria-hidden="true" />
            <input
              autoComplete="new-password"
              name="confirmPassword"
              onChange={updateField}
              placeholder="Repita a senha"
              type="password"
              value={form.confirmPassword}
            />
          </div>
        </label>

        {error && <p className="form-error">{error}</p>}

        <button className="command-button command-button--primary" type="submit">
          Criar conta
        </button>
      </form>

      <p className="auth-switch">
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>
    </AuthShell>
  );
}
