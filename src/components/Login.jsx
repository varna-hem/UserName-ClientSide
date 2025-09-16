import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    
    navigate("/reset-password");
  };

  return (
    <div className="login-container">
      <div className="login-page">
      <h2>Login Page</h2>
      <p>Please log in with your new password.</p>
      <image src= "../public/login.jpeg"></image>
      <button type="button" onClick={handleLogin}>
        Login
      </button>
    </div>
    </div>
  );
}

export default Login;
