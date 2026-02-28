import {
  MapContainer,
  TileLayer,
  useMapEvents,
  Circle,
  Marker,
  Popup
} from "react-leaflet";
import { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("https://your-backend.onrender.com");

// 🔹 AI Alert Generator
const generateAlert = (risk) => {
  if (risk > 70)
    return "⚠ High outbreak probability. Avoid crowded areas.";
  if (risk > 40)
    return "⚠ Moderate spread risk. Wear mask indoors.";
  return "✔ Low risk. Normal precautions advised.";
};

// 🔹 Risk Color
const getRiskColor = (risk) => {
  if (risk > 60) return "red";
  if (risk > 30) return "orange";
  return "green";
};

// 🔹 Handles Map Click
function MapClickHandler({ setCityData, disease }) {
  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;

      try {
        const res1 = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
          {
            headers: { "User-Agent": "pandemic-ai-app" }
          }
        );

        const data1 = await res1.json();
        const region = data1.address.state;

        if (!region) return;

        const res2 = await fetch(
          `https://your-backend.onrender.com/api/city-risk/${region}/${disease}`
        );

        const regionStats = await res2.json();
        setCityData(regionStats);

        socket.emit("joinCity", { city: region, disease });
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
  });

  return null;
}

export default function LocationRisk() {
  const [cityData, setCityData] = useState(null);
  const [disease, setDisease] = useState("covid");
  const [history, setHistory] = useState([]);

  // 🔹 Realtime updates
  useEffect(() => {
    socket.on("cityUpdate", (data) => {
      setCityData(data);
      setHistory((prev) => [...prev.slice(-9), data.risk]);
    });

    return () => socket.off("cityUpdate");
  }, []);

  return (
    <>
      <h2>Pandemic AI – Real-Time Location Risk Intelligence</h2>

      <select onChange={(e) => setDisease(e.target.value)}>
        <option value="covid">COVID</option>
        <option value="dengue">Dengue</option>
        <option value="flu">Flu</option>
      </select>

      <MapContainer
        center={[20, 77]}
        zoom={5}
        style={{ height: "450px", marginTop: "15px" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <MapClickHandler setCityData={setCityData} disease={disease} />

        {cityData && cityData.lat && cityData.lng && (
          <>
            <Circle
              center={[cityData.lat, cityData.lng]}
              radius={cityData.risk * 500}
              pathOptions={{
                color: getRiskColor(cityData.risk)
              }}
            />

            <Marker position={[cityData.lat, cityData.lng]}>
              <Popup>
                {cityData.city} <br />
                Risk: {cityData.risk}%
              </Popup>
            </Marker>
          </>
        )}
      </MapContainer>

      {cityData && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            background: "#f9f9f9"
          }}
        >
          <h3>{cityData.city}</h3>

          <p><strong>Disease:</strong> {cityData.disease}</p>
          <p><strong>Risk Level:</strong> {cityData.risk}%</p>
          <p><strong>Active Cases:</strong> {cityData.activeCases}</p>

          {/* Trend */}
          <p>
            <strong>Trend:</strong>{" "}
            {cityData.trend === "up" && "⬆ Increasing"}
            {cityData.trend === "down" && "⬇ Decreasing"}
            {cityData.trend === "stable" && "➖ Stable"}
          </p>

          {/* AI Alert */}
          <p><strong>AI Advisory:</strong> {generateAlert(cityData.risk)}</p>

          {/* Travel Safety */}
          <p>
            <strong>Travel Safety Score:</strong>{" "}
            {100 - cityData.risk}/100
          </p>

          {/* Hospital Load */}
          <h4>Hospital Load</h4>
          <div style={{ background: "#ddd", width: "250px" }}>
            <div
              style={{
                width: `${cityData.hospitalLoad || 0}%`,
                background: "red",
                color: "white",
                textAlign: "center"
              }}
            >
              {cityData.hospitalLoad || 0}%
            </div>
          </div>

          {/* Risk History */}
          <h4 style={{ marginTop: "15px" }}>Recent Risk Trend</h4>
          <div style={{ display: "flex", gap: "5px" }}>
            {history.map((r, i) => (
              <div
                key={i}
                style={{
                  width: "20px",
                  height: `${r * 1.5}px`,
                  background: getRiskColor(r)
                }}
              ></div>
            ))}
          </div>

          {/* Neighbor Comparison */}
          {cityData.neighbors && (
            <>
              <h4 style={{ marginTop: "15px" }}>
                Nearby Region Comparison
              </h4>
              {cityData.neighbors.map((n, i) => (
                <p key={i}>
                  {n.name}: {n.risk}%
                </p>
              ))}
            </>
          )}
        </div>
      )}
    </>
  );
}