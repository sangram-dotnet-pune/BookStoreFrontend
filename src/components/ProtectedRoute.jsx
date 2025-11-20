import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const loggedIn = localStorage.getItem("is_user_active") === "yes";

  if (!loggedIn) {
    return <Navigate to="/login" replace={true} />;
  }

  return children;
}
