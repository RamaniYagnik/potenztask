import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/Authcontext";

export default function PublicRoute({ children }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <Navigate to="/" replace /> : children;
}
