import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  return (
    <div>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", flex: 1 }}>
          <h2>Admin Dashboard</h2>

          <div style={{ display: "flex", gap: "20px" }}>
            <div style={{ background: "#fff", padding: "20px", boxShadow: "0 0 5px #ccc" }}>
              <h4>Total Users</h4>
              <p>1200</p>
            </div>

            <div style={{ background: "#fff", padding: "20px", boxShadow: "0 0 5px #ccc" }}>
              <h4>Active Outbreaks</h4>
              <p>8</p>
            </div>

            <div style={{ background: "#fff", padding: "20px", boxShadow: "0 0 5px #ccc" }}>
              <h4>Reports Generated</h4>
              <p>54</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
