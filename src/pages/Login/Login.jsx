import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import './Login.css'

function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const response = login(email, password);

    if (response.success) {
      navigate("/");
    } else {
      alert(response.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <div className="login-container">

<h2 className="headline">Login form </h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="login-button">Login</button>
      </div>
      
    </form>
  );
}

export default Login;