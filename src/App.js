import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NewsPage from "./pages/NewsPage";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import DiseaseDetail from "./pages/DiseaseDetail";
import LocationRisk from "./pages/LocationRisk";
import AIChat from "./pages/AIChat";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/disease/:name" element={<DiseaseDetail />} />
        <Route path="/location-risk" element={<LocationRisk />} />
        <Route path="/ai-chat" element={<AIChat />} />
      
        <Route path="/news" element={<NewsPage />} />
      </Routes>
    </Router>
  );
}

export default App;