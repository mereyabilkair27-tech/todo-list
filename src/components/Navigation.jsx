import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext";

function Navigation() {
  const { isAuthenticated } = useAuth();

  return (
    <nav className="main-navigation">
      <NavLink to="/about">About</NavLink>

      {isAuthenticated ? (
        <>
          <NavLink to="/todos">My tasks</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </>
      ) : (
        <NavLink to="/login">Login</NavLink>
      )}
    </nav>
  );
}

export default Navigation;
