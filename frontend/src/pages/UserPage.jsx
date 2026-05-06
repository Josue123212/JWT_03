import { useEffect, useState } from "react";
import { getUserBoard } from "../services/auth.service";

function UserPage({ user, userRoleText }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    const loadProtectedContent = async () => {
      try {
        const content = await getUserBoard(user.accessToken);

        if (!ignore) {
          setMessage(content);
          setError("");
        }
      } catch (requestError) {
        if (!ignore) {
          setError(requestError.message);
          setMessage("");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadProtectedContent();

    return () => {
      ignore = true;
    };
  }, [user.accessToken]);

  return (
    <section className="card">
      <h1>Usuario</h1>
      <p>Nombre: {user.username}</p>
      <p>Rol: {userRoleText}</p>
      <p>Correo: {user.email}</p>

      <div className="message-box">
        <h2>Respuesta del backend</h2>
        {isLoading ? <p>Cargando contenido protegido...</p> : null}
        {!isLoading && message ? <p>{message}</p> : null}
        {!isLoading && error ? <p className="error-text">{error}</p> : null}
      </div>
    </section>
  );
}

export default UserPage;
