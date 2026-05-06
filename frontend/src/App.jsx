import { useMemo, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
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

  const userRoleText = useMemo(() => {
    if (!user?.roles?.length) {
      return "Sin rol";
    }

    return user.roles
      .map((role) => role.replace("ROLE_", ""))
      .join(", ");
  }, [user]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <div className="app-shell">
      <div className="background-orb orb-one" aria-hidden="true" />
      <div className="background-orb orb-two" aria-hidden="true" />
      <div className="background-grid" aria-hidden="true" />

      <Navbar user={user} onLogout={handleLogout} />

      <main className="page-container">
        <Routes>
          <Route
            path="/"
            element={<HomePage user={user} userRoleText={userRoleText} />}
          />
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/user" replace />
              ) : (
                <LoginPage onLogin={handleLogin} />
              )
            }
          />
          <Route
            path="/user"
            element={
              <ProtectedRoute user={user}>
                <UserPage user={user} userRoleText={userRoleText} />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
