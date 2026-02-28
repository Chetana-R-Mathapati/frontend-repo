import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (role === "admin") {
      navigate("/admin");
    } else if (role === "user") {
      navigate("/user");
    } else {
      alert("Please select role");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "120px" }}>
      <h2>Pandemic AI Login</h2>

      <select onChange={(e) => setRole(e.target.value)}>
        <option>Select Role</option>
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>

      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
