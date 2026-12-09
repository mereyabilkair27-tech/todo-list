import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router";
import Navigation from "../components/Navigation";

function Header() {
  const { email, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogOut() {
    const result = await logout();

    if (!result.success) {
      console.error(result.error);
    }
    navigate("/login", { replace: true });
  }

  return (
    <header>
      <h1>Todo List App</h1>
      <Navigation />

      {isAuthenticated && (
        <div>
          <span>{email}</span>

          <button type="button" onClick={handleLogOut}>
            Log Out
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
