import { Navigate } from "react-router-dom";

function ProtectedRoute({ user, children }) {
  if (!user?.accessToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
