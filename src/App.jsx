import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import ResetPassword from "./components/Reset-Password";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </div>
  );
}
export default App;
