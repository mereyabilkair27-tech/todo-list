import { useAuth } from "../contexts/AuthContext";

function Header() {
  const { email, isAuthenticated, logout } = useAuth();

  async function handleLogOut() {
    const result = await logout();

    if (!result.success) {
      console.error(result.error);
    }
  }

  return (
    <header>
      <h1>Todo List App</h1>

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
