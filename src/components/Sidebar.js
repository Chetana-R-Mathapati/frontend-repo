import React, { useState, useEffect } from "react";
import HomeIcon from "@mui/icons-material/Home";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ChatIcon from "@mui/icons-material/Chat";
import ArticleIcon from "@mui/icons-material/Article";
import MapIcon from "@mui/icons-material/Map";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import SecurityIcon from "@mui/icons-material/Security";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const [mobile, setMobile] = useState(window.innerWidth <= 768);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {mobile && (
        <div style={styles.mobileHeader}>
          <MenuIcon
            style={{ fontSize: 32, cursor: "pointer", color: "#355872" }}
            onClick={() => setOpen(true)}
          />
        </div>
      )}

      <div
        style={{
          ...styles.sidebar,
          left: mobile ? (open ? "0" : "-260px") : "0",
        }}
      >
        {mobile && (
          <div style={styles.closeBtn}>
            <CloseIcon
              onClick={() => setOpen(false)}
              style={{ cursor: "pointer", color: "#355872" }}
            />
          </div>
        )}

        <h2 style={styles.logo}>PandemicIQ</h2>

        <div style={styles.menu}>
          <MenuItem
            icon={<HomeIcon />}
            label="Dashboard"
            onClick={() => navigate("/")}
          />

          <MenuItem
            icon={<LocationOnIcon />}
            label="Location Risk"
            onClick={() => navigate("/location-risk")}
          />

          <MenuItem
  icon={<ChatIcon />}
  label="AI Chatbot"
  onClick={() => navigate("/ai-chat")}
/>
          <MenuItem
  icon={<ArticleIcon />}
  label="News Updates"
  onClick={() => navigate("/news")}
/>
          <MenuItem icon={<MapIcon />} label="Risk Zone Map" />
          <MenuItem icon={<VaccinesIcon />} label="Vaccination Impact" />
          <MenuItem icon={<SecurityIcon />} label="Safety Tips" />
        </div>
      </div>

      {mobile && open && (
        <div style={styles.overlay} onClick={() => setOpen(false)} />
      )}
    </>
  );
};

const MenuItem = ({ icon, label, onClick }) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      onClick={onClick}
      style={{
        ...styles.menuItem,
        background: hover ? "#0C2C55" : "transparent",
        color: hover ? "#FFFFFF" : "#492828",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <span style={{ ...styles.icon, color: hover ? "#FFFFFF" : "#280905" }}>
        {icon}
      </span>
      <span>{label}</span>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    background: "#ECECEC",
    borderRight: "1px solid #e5e7eb",
    padding: "20px",
    position: "fixed",
    top: 0,
    transition: "0.3s",
    zIndex: 1000,
  },
  mobileHeader: {
    display: "flex",
    alignItems: "center",
    padding: "14px 18px",
    background: "#F7F8F0",
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 999,
  },
  closeBtn: {
    display: "flex",
    justifyContent: "flex-end",
  },
  logo: {
    marginBottom: "30px",
    color: "#0C2C55",
    fontFamily: "'Pacifico', cursive",
  },
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "400",
    fontSize: "18px",
  },
  icon: {},
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    background: "rgba(0,0,0,0.3)",
    zIndex: 900,
  },
};

export default Sidebar;