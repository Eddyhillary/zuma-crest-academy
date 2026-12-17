import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function LogoutButton({
  className = "logout-button",
}) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/portal/login", { replace: true });
  };

  return (
    <button onClick={handleLogout} className={className}>
      ↪ Sign Out
    </button>
  );
}

