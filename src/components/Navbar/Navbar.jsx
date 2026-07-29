import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>Blog App</h2>

      <div className="nav-links">
        {isAuthenticated && <Link to="/">Dashboard</Link>}

        {isAuthenticated && (
          <Link to="/create-post">Create Post</Link>
        )}

        {!isAuthenticated && <Link to="/login">Login</Link>}

        {!isAuthenticated && (
          <Link to="/register">Register</Link>
        )}

        {isAuthenticated && (
          <>
            <span>Welcome, {user?.name}</span>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;