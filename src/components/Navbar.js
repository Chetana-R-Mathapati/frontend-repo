import React from "react";

function Navbar() {
  return (
    <div style={{
      background: "#0d6efd",
      color: "#000000",
      padding: "15px",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h3>Pandemic AI Dashboard</h3>
      <div>
        <span style={{ marginRight: "20px" }}>Profile</span>
        <span>Logout</span>
      </div>
    </div>
  );
}

export default Navbar;
