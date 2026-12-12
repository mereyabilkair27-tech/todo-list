import { Link } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import Navigation from "../components/Navigation";

function Header() {
  const { isAuthenticated, logout } = useAuth();

  async function handleLogOut() {
    const result = await logout();

    if (!result.success) {
      console.error(result.error);
    }
  }

  return (
    <header className="app-header">
      <Link to="/" className="brand">
        <span className="brand-mark">L</span>
        little things
      </Link>

      <Navigation />

      {isAuthenticated && (
        <div className="header-user">
          <button
            type="button"
            className="logout-button"
            onClick={handleLogOut}
          >
            Log out
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
