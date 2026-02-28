import React from "react";
import "./UserDashboard.css";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Avatar,
  Grid,
  Paper,
  IconButton,
  InputBase,
} from "@mui/material";
import Sidebar from "../components/Sidebar";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import PublicIcon from "@mui/icons-material/Public";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import UpdateIcon from "@mui/icons-material/Update";
import { useEffect, useState } from "react";
const UserDashboard = () => {
  const navigate = useNavigate();   
  const [activeCases, setActiveCases] = useState(1245670);
const [recovered, setRecovered] = useState(5432890);
const [deaths, setDeaths] = useState(210345);
const [time, setTime] = useState(new Date().toLocaleTimeString());
const [dailyCases, setDailyCases] = useState([120, 150, 180, 220, 260, 300, 340]);
const [icuLoad, setIcuLoad] = useState(85);
const [beds, setBeds] = useState(120);
const [vaccinated, setVaccinated] = useState(68);
const [booster, setBooster] = useState(42);
const [probability, setProbability] = useState(64);

useEffect(() => {
  setDailyCases(prev => [...prev.slice(1), prev[prev.length-1] + Math.floor(Math.random()*30)]);
setIcuLoad(prev => Math.min(100, prev + Math.floor(Math.random()*3 - 1)));
setBeds(prev => prev - Math.floor(Math.random()*3));
setVaccinated(prev => Math.min(100, prev + Math.floor(Math.random()*2)));
setBooster(prev => Math.min(100, prev + Math.floor(Math.random()*1)));
setProbability(prev => Math.min(100, prev + Math.floor(Math.random()*5 - 2)));

  const interval = setInterval(() => {
    setActiveCases(prev => prev + Math.floor(Math.random() * 50));
    setRecovered(prev => prev + Math.floor(Math.random() * 40));
    setDeaths(prev => prev + Math.floor(Math.random() * 10));
    setTime(new Date().toLocaleTimeString());
  }, 3000);

  return () => clearInterval(interval);
}, []);

  return (
    <Box className="dashboard-container" sx={{ display: "flex", minHeight: "100vh", background: "#E6F0FA", m: 0 }}>
      <Sidebar />

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          background: "#E6F0FA",
          flexGrow: 1,
          p: 0,
          pt: { xs: "64px", md: 0 },
          marginLeft: { xs: 0, md: "220px" },
          width: { xs: "100%", md: "calc(100% - 220px)" },
        }}
      >
    {/* Centered container so top-bar and panels align with image */}
    <Box className="dashboard-inner" sx={{ width: '100%', maxWidth: 1200, mx: 'auto' }}>
      {/* Top Bar */}
      <Grid
        container
        alignItems="center"
        justifyContent="space-between"
        sx={{
          background: "#FFF",
          borderRadius: 3,
          boxShadow: 1,
          p: { xs: 1, md: 2 },
          mt: { xs: 0, md: 3 },
          mb: 0,
        }}
      >
      {/* Search */}
      <Grid item xs={12} md={9}>
        <Paper
          component="form"
          elevation={0}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
              p: 1,
            pl: 2,
            borderRadius: 2,
            background: "#F8FAFF",
            width: { xs: "100%", md: "100%" },
              mt: { xs: 0, md: 1 },
          }}
        >
          <SearchIcon sx={{ color: "#0B3D91" }} />
          <InputBase
            placeholder="Search for services..."
            sx={{
              width: "100%",
              fontSize: { xs: 14, md: 16 },
            }}
            inputProps={{ "aria-label": "search" }}
          />
        </Paper>
      </Grid>


      {/* Icons & Avatar */}
      <Grid
        item
        xs={12}
        md={3}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: { xs: "flex-start", md: "flex-end" },
          mt: { xs: 1, md: 0 },
          gap: 2,
          pr: { md: 1 }
        }}
      >
        <IconButton sx={{ display: { xs: "none", md: "inline-flex" } }}>
          <NotificationsIcon sx={{ color: "#0B3D91" }} />
        </IconButton>
        <Avatar sx={{ width: 36, height: 36 }}>U</Avatar>
      </Grid>
    </Grid>

      {/* Rest of dashboard content */}
      <Box sx={{ p: { xs: 2, md: 3 } }} className="dashboard-content">
        {/* ================= DATASET UPLOAD SECTION ================= */}
<Box sx={{ mb: 4 }}>
  <Paper
    sx={{
      p: 3,
      borderRadius: 3,
      background: "linear-gradient(135deg,#0B3D91,#1976d2)",
      color: "white",
      textAlign: "center",
      boxShadow: 3,
    }}
  >
    <Typography variant="h6" sx={{ mb: 2 }}>
      Upload Pandemic Dataset (CSV)
    </Typography>

    <Box>
      <input
        id="csv-upload"
        type="file"
        accept=".csv"
        style={{ display: "none" }}
        onChange={async (e) => {
          const file = e.target.files[0];

          if (!file) {
            alert("No file selected");
            return;
          }

          console.log("Selected file:", file.name);

          const formData = new FormData();
          formData.append("file", file);

          try {
            const response = await fetch("http://localhost:5000/upload", {
              method: "POST",
              body: formData,
            });

            const data = await response.json();

            console.log("Server response:", data);
            alert("Rows Uploaded: " + data.totalRows);
          } catch (error) {
            console.error("Upload failed:", error);
            alert("Upload failed");
          }
        }}
      />

      <label htmlFor="csv-upload">
        <Paper
          sx={{
            display: "inline-block",
            px: 3,
            py: 1,
            background: "white",
            color: "#0B3D91",
            cursor: "pointer",
            borderRadius: 2,
            fontWeight: "bold",
            "&:hover": { background: "#f0f0f0" },
          }}
        >
          Choose CSV File
        </Paper>
      </label>
    </Box>

    <Typography variant="caption" display="block" sx={{ mt: 2 }}>
      Upload real-time pandemic dataset for AI analysis
    </Typography>
  </Paper>
</Box>
        
        {/* Disease Selection Section */}
<Box sx={{ mb: 4 }}>
  <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
    Select Disease Intelligence
  </Typography>

  <Grid container spacing={2}>
    {[
      "COVID-19",
      "Influenza",
      "Ebola",
      "Nipah",
      "Zika",
      "Dengue",
      "Tuberculosis",
      "SARS",
      "MERS",
      "Monkeypox"
    ].map((disease, index) => (
      <Grid item xs={12} sm={6} md={4} key={index}>
        <Paper
          sx={{
            p: 2,
            textAlign: "center",
            cursor: "pointer",
            borderRadius: 3,
            background: "#ffffff",
            transition: "0.3s",
            boxShadow: 2,
            "&:hover": {
              transform: "scale(1.05)",
              background: "#E3F2FD"
            }
          }}
        onClick={() => navigate(`/disease/${disease.toLowerCase()}`)}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {disease}
          </Typography>
          <Typography variant="caption">
            View Full Disease Report
          </Typography>
        </Paper>
      </Grid>
    ))}
  </Grid>
</Box>
        <Grid container spacing={2} className="dashboard-grid">
          

          <Grid item xs={12} md={8}>
  <Typography className="panel-title">Outbreak Risk Map</Typography>

<Box
  sx={{
    mt: 2,
    width: "100%",
    height: {
      xs: "260px",   // mobile
      sm: "320px",   // small tablets
      md: "420px",   // tablets
      lg: "520px",   // desktop
      xl: "500px",   // large screens
    },
     width: {
      xs: "460px",   // mobile
      sm: "420px",   
      md: "420px",   // tablets
      lg: "620px",   // desktop
      xl: "750px",   // large screens
    },
    borderRadius: "12px",
    overflow: "hidden",
    position: "relative",
    background: "linear-gradient(180deg,#0a1f2d,#06141f)",
  }}
>

    <svg
      viewBox="0 0 900 450"
      preserveAspectRatio="xMidYMid meet"
      width="100%"
      height="100%"
      style={{ display: "block" }}
    >

      {/* World map */}
      <image
        href="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
        width="900"
        height="450"
        opacity="0.25"
      />

      {/* HIGH RISK */}
      <circle cx="220" cy="180" r="25" fill="#ff4d4d" opacity="0.85">
        <animate attributeName="r" values="20;30;20" dur="2s" repeatCount="indefinite"/>
      </circle>

      <circle cx="480" cy="200" r="22" fill="#ff4d4d" opacity="0.85">
        <animate attributeName="r" values="18;28;18" dur="2s" repeatCount="indefinite"/>
      </circle>

      {/* MEDIUM */}
      <circle cx="600" cy="150" r="18" fill="#ffa726" opacity="0.7" />
      <circle cx="320" cy="240" r="18" fill="#ffa726" opacity="0.7" />

      {/* LOW */}
      <circle cx="700" cy="260" r="14" fill="#4caf50" opacity="0.6" />
      <circle cx="150" cy="260" r="14" fill="#4caf50" opacity="0.6" />

      {/* LEGEND */}
      <g transform="translate(650,320)">
        <rect width="220" height="110" rx="6" fill="rgba(0,0,0,0.45)" />

        <text x="12" y="22" fill="#fff" fontSize="13" fontWeight="bold">
          Risk Level
        </text>

        <circle cx="18" cy="45" r="7" fill="#ff4d4d" />
        <text x="32" y="49" fill="#fff" fontSize="12">High</text>

        <circle cx="18" cy="70" r="7" fill="#ffa726" />
        <text x="32" y="74" fill="#fff" fontSize="12">Medium</text>

        <circle cx="18" cy="95" r="7" fill="#4caf50" />
        <text x="32" y="99" fill="#fff" fontSize="12">Low</text>
      </g>

    </svg>
  </Box>
</Grid>

         <Grid item xs={12} sm={12} md={4} lg={4}>
<Paper
  className="panel panel--accent panel--large"
  sx={{
    height: "80%",
    minHeight: {
      xs: "260px",   // mobile
      sm: "300px",   // tablet
      md: "50%",    // laptop
    },
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    p: { xs: 2, md: 3 },
  }}
>



    {/* Header */}
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Typography className="panel-title">
        Global Pandemic Overview
      </Typography>
      <PublicIcon />
    </Box>

    {/* Live Stats */}
    <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 2 }}>

      {/* Active Cases */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {activeCases.toLocaleString()}
          </Typography>
          <Typography variant="caption">Active Cases</Typography>
        </Box>
        <TrendingUpIcon sx={{ color: "#ff4d4d" }} />
      </Box>

      {/* Recovered */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {recovered.toLocaleString()}
          </Typography>
          <Typography variant="caption">Recovered</Typography>
        </Box>
        <MonitorHeartIcon sx={{ color: "#4caf50" }} />
      </Box>

      {/* Deaths */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {deaths.toLocaleString()}
          </Typography>
          <Typography variant="caption">Deaths</Typography>
        </Box>
        <TrendingDownIcon sx={{ color: "#ffa726" }} />
      </Box>
    </Box>

    {/* Real-time footer */}
    <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: 1 }}>
      <UpdateIcon sx={{ fontSize: 16 }} />
      <Typography variant="caption">
        Last updated: {time}
      </Typography>
    </Box>

  </Paper>
</Grid>

          <Grid item xs={12} md={4}>
           <Paper className="panel panel--large panel--trend">
  <Typography className="panel-title">Daily Cases Trend</Typography>

  <Box sx={{ mt: 3 }}>
    <svg width="100%" height="160">
      {dailyCases.map((val, i) => (
        <circle
          key={i}
          cx={i * 50 + 20}
          cy={160 - val/3}
          r="6"
          fill="#0B3D91"
        />
      ))}

      <polyline
        fill="none"
        stroke="#0B3D91"
        strokeWidth="3"
        points={dailyCases.map((v,i)=>`${i*50+20},${160-v/3}`).join(" ")}
      />
    </svg>
  </Box>
</Paper>

          </Grid>

          <Grid item xs={12} md={4}>
           <Paper className="panel panel--medium panel--capacity">
  <Typography className="panel-title">Healthcare Capacity</Typography>

  <Box sx={{ mt: 3 }}>
    <Typography variant="h5">{icuLoad}% ICU Load</Typography>

    <Box
      sx={{
        mt: 1,
        height: 12,
        borderRadius: 6,
        background: "#e0e0e0",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          width: `${icuLoad}%`,
          height: "100%",
          background: icuLoad > 80 ? "#ff4d4d" : "#4caf50",
          transition: "0.6s",
        }}
      />
    </Box>

    <Typography sx={{ mt: 2 }}>Available Beds: {beds}</Typography>
  </Box>
</Paper>

          </Grid>

          

          <Grid item xs={12} md={8}>
           <Paper className="panel panel--medium panel--vaccination">
  <Typography className="panel-title">Vaccination Rate</Typography>

  <Box sx={{ mt: 3, display: "flex", justifyContent: "space-around" }}>

    {/* Vaccinated Ring */}
    <Box sx={{ textAlign: "center" }}>
      <svg width="120" height="120">
        <circle cx="60" cy="60" r="50" stroke="#eee" strokeWidth="10" fill="none"/>
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="#4caf50"
          strokeWidth="10"
          fill="none"
          strokeDasharray={314}
          strokeDashoffset={314 - (314 * vaccinated)/100}
          strokeLinecap="round"
          style={{ transition: "0.8s" }}
        />
      </svg>
      <Typography variant="h6">{vaccinated}%</Typography>
      <Typography variant="caption">Vaccinated</Typography>
    </Box>

    {/* Booster Ring */}
    <Box sx={{ textAlign: "center" }}>
      <svg width="120" height="120">
        <circle cx="60" cy="60" r="50" stroke="#eee" strokeWidth="10" fill="none"/>
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="#0B3D91"
          strokeWidth="10"
          fill="none"
          strokeDasharray={314}
          strokeDashoffset={314 - (314 * booster)/100}
          strokeLinecap="round"
          style={{ transition: "0.8s" }}
        />
      </svg>
      <Typography variant="h6">{booster}%</Typography>
      <Typography variant="caption">Booster</Typography>
    </Box>

  </Box>
</Paper>


          </Grid>

          <Grid item xs={12} md={4}>
           <Paper className="panel panel--small panel--probability">
  <Typography className="panel-title">Outbreak Probability</Typography>

  <Box sx={{ mt: 3, textAlign: "center" }}>
    <svg width="150" height="150">
      <circle cx="75" cy="75" r="60" stroke="#eee" strokeWidth="12" fill="none"/>

      <circle
        cx="75"
        cy="75"
        r="60"
        stroke="#ff4d4d"
        strokeWidth="12"
        fill="none"
        strokeDasharray={377}
        strokeDashoffset={377 - (377 * probability)/100}
        strokeLinecap="round"
        style={{ transition: "0.8s" }}
      />

      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="22"
        fontWeight="bold"
        fill="#ff4d4d"
      >
        {probability}%
      </text>
    </svg>

    <Typography variant="caption">AI Risk Prediction</Typography>
  </Box>
</Paper>


          </Grid>
        </Grid>
      </Box>
    </Box>
    </Box>
  </Box>
  );
};

export default UserDashboard;