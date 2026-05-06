function HomePage({ user, userRoleText }) {
  return (
    <section className="card">
      <h1>Inicio</h1>

      {!user ? (
        <>
          <p>Bienvenido. Inicia sesión para consultar la ruta protegida del backend.</p>
          <p>La barra de navegación cambia automáticamente cuando la sesión está activa.</p>
        </>
      ) : (
        <>
          <p>Bienvenido, {user.username}.</p>
          <p>Rol: {userRoleText}</p>
          <p>Tu token ya está guardado para acceder a la vista de usuario.</p>
        </>
      )}
    </section>
  );
}

export default HomePage;
