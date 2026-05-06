import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/auth.service";

function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const nextErrors = {};

    if (!username.trim()) {
      nextErrors.username = "Debes ingresar el usuario.";
    }

    if (!password.trim()) {
      nextErrors.password = "Debes ingresar la contraseña.";
    } else if (password.trim().length < 4) {
      nextErrors.password = "La contraseña debe tener al menos 4 caracteres.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError("");

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const userData = await loginUser(username.trim(), password);
      onLogin(userData);
      navigate("/user");
    } catch (error) {
      setServerError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="card form-card">
      <h1>Iniciar sesión</h1>
      <p className="helper-text">Usa el usuario registrado en la base de datos del backend.</p>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="username">Usuario</label>
        <input
          id="username"
          name="username"
          type="text"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Ingresa tu usuario"
        />
        {errors.username ? <p className="error-text">{errors.username}</p> : null}

        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Ingresa tu contraseña"
        />
        {errors.password ? <p className="error-text">{errors.password}</p> : null}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Ingresando..." : "Iniciar sesión"}
        </button>
      </form>

      {serverError ? <p className="error-text">{serverError}</p> : null}
    </section>
  );
}

export default LoginPage;
