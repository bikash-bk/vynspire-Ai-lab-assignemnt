import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Blog App</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/create-post">Create Post</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;