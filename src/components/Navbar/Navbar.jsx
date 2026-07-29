import "./Navbar.css";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <nav className="navbar">
      <h2>Blog App</h2>

      <div className="nav-links">
        {isAuthenticated && <Link to="/">Dashboard</Link>}

        {isAuthenticated && <Link to="/create-post">Create Post</Link>}

        {!isAuthenticated && <Link to="/login">Login</Link>}

        {!isAuthenticated && <Link to="/register">Register</Link>}

        {isAuthenticated && (
          <>
            <span>{user?.name}</span>

            <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;