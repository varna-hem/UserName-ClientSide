import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useSearchParams, useNavigate } from "react-router-dom";


function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [searchParams] = useSearchParams();
  const token = searchParams.get("token"); 
  console.log("Token from URL:", token);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await axios.post("http://localhost:8080/auth/reset-password", {
        token,
        newPassword: password,
      });

   
      toast.success("Password updated successfully!");
      setMessage(response.data.message || "Password reset successfully.");
    
    navigate("/login", { state: { message: "Password reset successfully! Please log in." } });
    

    } catch (error) {
      const errMsg = error.response?.data?.message || "Invalid token";
      setError(errMsg);
      toast.error(errMsg); 
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="container">
    <div className="reset-password">
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit} className="reset-form">
        <label>
          New Password:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
        </label>
        <label>
          Confirm Password:
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={loading}
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Resetting..." : "Reset Password"}
        </button>

        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
      </form>
    </div>
    </div>
   
  );
}

export default ResetPassword;
