import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    
    navigate("/reset-password");
  };

  return (
    <div className="login-container">
      <h2>Login Page</h2>
      <p>Please log in with your new password.</p>
      <button type="button" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;
