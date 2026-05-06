# PASO A PASO

## 1. Arranque del frontend

Primero monté un frontend aparte con React usando Vite, porque en este proyecto solo estaba el backend.

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install react-router-dom
```

Con eso quedó lista la carpeta `frontend`.

## 2. Cambio necesario en el backend

Antes de probar el login tuve que ajustar CORS, porque el servidor estaba aceptando `http://localhost:8080` y el frontend de Vite levanta en `http://localhost:5173`.

En `server.js` dejé esto:

```js
const corsoptions = {
  origin: "http://localhost:5173",
};
```

Si no se cambia eso, el navegador bloquea las peticiones.

## 3. Organización que usé en `src`

Para no mezclar todo, separé componentes, páginas y servicios.

```text
src/
  components/
    Navbar.jsx
    ProtectedRoute.jsx
  pages/
    HomePage.jsx
    LoginPage.jsx
    UserPage.jsx
  services/
    auth.service.js
  App.jsx
  main.jsx
  index.css
```

## 4. Servicio para hablar con el backend

Acá dejé las dos peticiones principales:

- `POST /api/auth/signin`
- `GET /api/test/user`

Archivo: `frontend/src/services/auth.service.js`

```js
const API_URL = "http://localhost:3000/api";

export async function loginUser(username, password) {
  const response = await fetch(`${API_URL}/auth/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al iniciar sesión");
  }

  return data;
}

export async function getUserBoard(token) {
  const response = await fetch(`${API_URL}/test/user`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.text();

  if (!response.ok) {
    throw new Error(data || "Error al cargar la vista de usuario");
  }

  return data;
}
```

Lo importante acá es que el token va en:

```http
Authorization: Bearer TOKEN
```

## 5. Barra de navegación dinámica

La idea fue que cambie sola según si hay sesión o no.

Si no hay usuario:

- Inicio
- Login

Si sí hay usuario:

- Inicio
- Usuario
- Cerrar sesión

Archivo: `frontend/src/components/Navbar.jsx`

```jsx
import { Link } from "react-router-dom";

function Navbar({ user, onLogout }) {
  return (
    <nav>
      <ul style={{ display: "flex", gap: "1rem", listStyle: "none", padding: 0 }}>
        <li>
          <Link to="/">Inicio</Link>
        </li>

        {!user ? (
          <li>
            <Link to="/login">Login</Link>
          </li>
        ) : (
          <>
            <li>
              <Link to="/user">Usuario</Link>
            </li>
            <li>
              <button onClick={onLogout}>Cerrar sesión</button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
```

## 6. Ruta protegida

La página `/user` no la dejé libre. Si no hay usuario autenticado, redirige al login.

Archivo: `frontend/src/components/ProtectedRoute.jsx`

```jsx
import { Navigate } from "react-router-dom";

function ProtectedRoute({ user, children }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
```

## 7. Vista de inicio

En inicio dejé algo simple:

- si no hay sesión, muestra un mensaje normal
- si ya inició sesión, muestra nombre y rol

Archivo: `frontend/src/pages/HomePage.jsx`

```jsx
function HomePage({ user }) {
  return (
    <div>
      <h1>Inicio</h1>

      {!user ? (
        <p>Bienvenido. Inicia sesión para ver el contenido protegido.</p>
      ) : (
        <>
          <p>Bienvenido, {user.username}</p>
          <p>Rol: {user.roles?.join(", ")}</p>
        </>
      )}
    </div>
  );
}

export default HomePage;
```

## 8. Login con validación desde el front

Acá validé antes de mandar al backend:

- que el usuario no esté vacío
- que la contraseña no esté vacía
- que la contraseña tenga mínimo 4 caracteres

Si todo sale bien:

- guarda la respuesta del backend
- guarda el `accessToken`
- redirige a `/user`

Archivo: `frontend/src/pages/LoginPage.jsx`

```jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/auth.service";

function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const validateForm = () => {
    const newErrors = {};

    if (!username.trim()) {
      newErrors.username = "El usuario es obligatorio";
    }

    if (!password.trim()) {
      newErrors.password = "La contraseña es obligatoria";
    } else if (password.length < 4) {
      newErrors.password = "La contraseña debe tener al menos 4 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!validateForm()) {
      return;
    }

    try {
      const data = await loginUser(username, password);
      onLogin(data);
      navigate("/user");
    } catch (error) {
      setServerError(error.message);
    }
  };

  return (
    <div>
      <h1>Iniciar sesión</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Usuario</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {errors.username && <p>{errors.username}</p>}
        </div>

        <div>
          <label>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <p>{errors.password}</p>}
        </div>

        <button type="submit">Iniciar sesión</button>
      </form>

      {serverError && <p>{serverError}</p>}
    </div>
  );
}

export default LoginPage;
```

## 9. Página de usuario

Esta parte consume el endpoint protegido. Apenas entra el usuario, hace la petición con el token y muestra el mensaje que devuelve el backend.

Archivo: `frontend/src/pages/UserPage.jsx`

```jsx
import { useEffect, useState } from "react";
import { getUserBoard } from "../services/auth.service";

function UserPage({ user }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUserBoard = async () => {
      try {
        const data = await getUserBoard(user.accessToken);
        setMessage(data);
      } catch (err) {
        setError(err.message);
      }
    };

    loadUserBoard();
  }, [user]);

  return (
    <div>
      <h1>Página Usuario</h1>
      <p>Nombre: {user.username}</p>
      <p>Rol: {user.roles?.join(", ")}</p>
      {message && <p>Mensaje del backend: {message}</p>}
      {error && <p>{error}</p>}
    </div>
  );
}

export default UserPage;
```

## 10. Estado global simple desde `App.jsx`

No usé contexto ni Redux porque para este caso no hacía falta. Lo manejé con `useState` en `App.jsx` y además lo guardé en `localStorage` para no perder la sesión al recargar.

Archivo: `frontend/src/App.jsx`

```jsx
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import UserPage from "./pages/UserPage";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<HomePage user={user} />} />
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route
          path="/user"
          element={
            <ProtectedRoute user={user}>
              <UserPage user={user} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

## 11. Entrada principal

Archivo: `frontend/src/main.jsx`

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

## 12. Estilos básicos

No le metí mucho diseño, solo lo mínimo para que se vea ordenado.

Archivo: `frontend/src/index.css`

```css
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
}

nav {
  background: #222;
  padding: 1rem;
}

nav a,
nav button {
  color: white;
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
}

div {
  padding: 1rem;
}

input {
  display: block;
  margin-bottom: 0.5rem;
  padding: 0.5rem;
}

button {
  padding: 0.5rem 1rem;
}
```

## 13. Ejecución

Backend:

```bash
cd e:\Desarrollo_web_Avanzado\JWT03
npm start
```

Frontend:

```bash
cd e:\Desarrollo_web_Avanzado\JWT03\frontend
npm run dev
```

## 14. Capturas que debo tomar

Para la entrega, las capturas que voy a tomar son estas:

1. Pantalla inicial sin sesión, donde se vea la barra con `Inicio` y `Login`.
2. Formulario de login con los campos `usuario` y `contraseña`.
3. Validación del formulario cuando se intenta enviar vacío o con datos incompletos.
4. Inicio de sesión correcto, donde ya cambie la navegación a `Inicio`, `Usuario` y `Cerrar sesión`.
5. Vista principal mostrando el nombre del usuario y su rol.
6. Página `/user` mostrando el mensaje recibido desde el backend.
7. Prueba del token enviado en la petición, si se quiere apoyar con la pestaña `Network` del navegador.
8. Estado final después de presionar `Cerrar sesión`, mostrando que vuelve a aparecer `Login`.
