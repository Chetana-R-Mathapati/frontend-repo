import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  LineChart, Line, XAxis, YAxis,
  Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import "bootstrap/dist/css/bootstrap.min.css";

const COLORS = ["#0d6efd", "#198754", "#dc3545"];

/* =========================
   Genuine Disease Profiles
========================= */

const diseaseProfiles = {
  "covid-19": {
    name: "COVID-19",
    timeline: [
      { phase: "🦠 Origin", description: "First identified in Wuhan, China (2019)." },
      { phase: "🌍 Global Spread", description: "Declared a pandemic by WHO in March 2020." },
      { phase: "📈 Peak Wave", description: "Delta and Omicron variants caused global surges." },
      { phase: "💉 Vaccine Phase", description: "mRNA vaccines rolled out worldwide." },
      { phase: "📉 Decline", description: "Transitioned toward endemic management." }
    ],
    casesTrend: [
      { name: "Day Before Yesterday", cases: 210000 },
      { name: "Yesterday", cases: 225000 },
      { name: "Today", cases: 240000 }
    ],
    distribution: [
      { name: "Active", value: 240000 },
      { name: "Recovered", value: 6500000 },
      { name: "Deaths", value: 52000 }
    ],
    mortalityRate: "2.1%",
    r0: "2.5 – 3.5",
    vaccine: "mRNA, Viral Vector"
  },

  influenza: {
    name: "Influenza",
    timeline: [
      { phase: "🦠 Origin", description: "Seasonal respiratory virus." },
      { phase: "🌍 Global Spread", description: "Annual winter outbreaks globally." },
      { phase: "📈 Peak Wave", description: "Seasonal spikes during cold months." },
      { phase: "💉 Vaccine Phase", description: "Annual updated vaccine programs." },
      { phase: "📉 Decline", description: "Post-season reduction in cases." }
    ],
    casesTrend: [
      { name: "Day Before Yesterday", cases: 35000 },
      { name: "Yesterday", cases: 42000 },
      { name: "Today", cases: 39000 }
    ],
    distribution: [
      { name: "Active", value: 39000 },
      { name: "Recovered", value: 800000 },
      { name: "Deaths", value: 5000 }
    ],
    mortalityRate: "0.1%",
    r0: "1.2 – 1.5",
    vaccine: "Seasonal inactivated vaccine"
  },

  ebola: {
    name: "Ebola",
    timeline: [
      { phase: "🦠 Origin", description: "First identified in Africa (1976)." },
      { phase: "🌍 Global Spread", description: "Localized outbreaks in West Africa." },
      { phase: "📈 Peak Wave", description: "Major outbreak during 2014–2016." },
      { phase: "💉 Vaccine Phase", description: "rVSV-ZEBOV vaccine introduced." },
      { phase: "📉 Decline", description: "Controlled through isolation & vaccination." }
    ],
    casesTrend: [
      { name: "Day Before Yesterday", cases: 50 },
      { name: "Yesterday", cases: 48 },
      { name: "Today", cases: 45 }
    ],
    distribution: [
      { name: "Active", value: 45 },
      { name: "Recovered", value: 3000 },
      { name: "Deaths", value: 1500 }
    ],
    mortalityRate: "50%",
    r0: "1.5 – 2.5",
    vaccine: "rVSV-ZEBOV"
  }
  ,
    nipah: {
    name: "Nipah Virus",
    timeline: [
      { phase: "🦠 Origin", description: "First identified in Malaysia (1998)." },
      { phase: "🌍 Global Spread", description: "Outbreaks mainly in South & Southeast Asia." },
      { phase: "📈 Peak Wave", description: "Periodic outbreaks in Bangladesh & India." },
      { phase: "💉 Vaccine Phase", description: "No approved vaccine yet (under research)." },
      { phase: "📉 Decline", description: "Controlled via quarantine & contact tracing." }
    ],
    casesTrend: [
      { name: "Day Before Yesterday", cases: 12 },
      { name: "Yesterday", cases: 15 },
      { name: "Today", cases: 14 }
    ],
    distribution: [
      { name: "Active", value: 14 },
      { name: "Recovered", value: 120 },
      { name: "Deaths", value: 90 }
    ],
    mortalityRate: "40–75%",
    r0: "0.5 – 1.0",
    vaccine: "Under development"
  },

  zika: {
    name: "Zika Virus",
    timeline: [
      { phase: "🦠 Origin", description: "Identified in Uganda (1947)." },
      { phase: "🌍 Global Spread", description: "Spread in Americas (2015–2016)." },
      { phase: "📈 Peak Wave", description: "Linked to birth defects surge." },
      { phase: "💉 Vaccine Phase", description: "Vaccine research ongoing." },
      { phase: "📉 Decline", description: "Reduced cases after 2017." }
    ],
    casesTrend: [
      { name: "Day Before Yesterday", cases: 120 },
      { name: "Yesterday", cases: 140 },
      { name: "Today", cases: 135 }
    ],
    distribution: [
      { name: "Active", value: 135 },
      { name: "Recovered", value: 5000 },
      { name: "Deaths", value: 5 }
    ],
    mortalityRate: "<1%",
    r0: "1.4 – 6.6",
    vaccine: "Under research"
  },

  dengue: {
    name: "Dengue",
    timeline: [
      { phase: "🦠 Origin", description: "Mosquito-borne viral infection." },
      { phase: "🌍 Global Spread", description: "Common in tropical regions." },
      { phase: "📈 Peak Wave", description: "Monsoon season outbreaks." },
      { phase: "💉 Vaccine Phase", description: "Dengvaxia vaccine available." },
      { phase: "📉 Decline", description: "Vector control reduces spread." }
    ],
    casesTrend: [
      { name: "Day Before Yesterday", cases: 5000 },
      { name: "Yesterday", cases: 5400 },
      { name: "Today", cases: 5200 }
    ],
    distribution: [
      { name: "Active", value: 5200 },
      { name: "Recovered", value: 120000 },
      { name: "Deaths", value: 2000 }
    ],
    mortalityRate: "1–5%",
    r0: "2 – 4",
    vaccine: "Dengvaxia"
  },

  tuberculosis: {
    name: "Tuberculosis (TB)",
    timeline: [
      { phase: "🦠 Origin", description: "Ancient bacterial disease." },
      { phase: "🌍 Global Spread", description: "One of top infectious killers globally." },
      { phase: "📈 Peak Wave", description: "High prevalence in developing nations." },
      { phase: "💉 Vaccine Phase", description: "BCG vaccine introduced." },
      { phase: "📉 Decline", description: "Antibiotics reduce mortality." }
    ],
    casesTrend: [
      { name: "Day Before Yesterday", cases: 30000 },
      { name: "Yesterday", cases: 31000 },
      { name: "Today", cases: 32000 }
    ],
    distribution: [
      { name: "Active", value: 32000 },
      { name: "Recovered", value: 2000000 },
      { name: "Deaths", value: 150000 }
    ],
    mortalityRate: "15%",
    r0: "1.0 – 1.5",
    vaccine: "BCG"
  },

  sars: {
    name: "SARS",
    timeline: [
      { phase: "🦠 Origin", description: "Emergence in China (2002)." },
      { phase: "🌍 Global Spread", description: "Spread to 29 countries." },
      { phase: "📈 Peak Wave", description: "Global outbreak in 2003." },
      { phase: "💉 Vaccine Phase", description: "No vaccine developed." },
      { phase: "📉 Decline", description: "Contained by mid-2003." }
    ],
    casesTrend: [
      { name: "Day Before Yesterday", cases: 5 },
      { name: "Yesterday", cases: 4 },
      { name: "Today", cases: 3 }
    ],
    distribution: [
      { name: "Active", value: 3 },
      { name: "Recovered", value: 8000 },
      { name: "Deaths", value: 774 }
    ],
    mortalityRate: "9.6%",
    r0: "2 – 4",
    vaccine: "None"
  },

  mers: {
    name: "MERS",
    timeline: [
      { phase: "🦠 Origin", description: "Identified in Saudi Arabia (2012)." },
      { phase: "🌍 Global Spread", description: "Limited outbreaks in Middle East." },
      { phase: "📈 Peak Wave", description: "South Korea outbreak (2015)." },
      { phase: "💉 Vaccine Phase", description: "No approved vaccine." },
      { phase: "📉 Decline", description: "Strict infection control reduced spread." }
    ],
    casesTrend: [
      { name: "Day Before Yesterday", cases: 2 },
      { name: "Yesterday", cases: 3 },
      { name: "Today", cases: 2 }
    ],
    distribution: [
      { name: "Active", value: 2 },
      { name: "Recovered", value: 1800 },
      { name: "Deaths", value: 850 }
    ],
    mortalityRate: "34%",
    r0: "<1",
    vaccine: "None"
  },

  monkeypox: {
    name: "Monkeypox",
    timeline: [
      { phase: "🦠 Origin", description: "First identified in 1958 (Africa)." },
      { phase: "🌍 Global Spread", description: "Global outbreak in 2022." },
      { phase: "📈 Peak Wave", description: "Rapid international spread." },
      { phase: "💉 Vaccine Phase", description: "Smallpox vaccine used." },
      { phase: "📉 Decline", description: "Cases declined after vaccination campaigns." }
    ],
    casesTrend: [
      { name: "Day Before Yesterday", cases: 300 },
      { name: "Yesterday", cases: 280 },
      { name: "Today", cases: 260 }
    ],
    distribution: [
      { name: "Active", value: 260 },
      { name: "Recovered", value: 85000 },
      { name: "Deaths", value: 120 }
    ],
    mortalityRate: "3–6%",
    r0: "1 – 2",
    vaccine: "JYNNEOS (Smallpox vaccine)"
  }
};

/* =========================
   Component
========================= */

function DiseaseDetail() {
  const { name } = useParams();
  const navigate = useNavigate();

  const profile = diseaseProfiles[name?.toLowerCase()];

  if (!profile) {
    return (
      <div className="container mt-5 text-center">
        <h2 className="text-danger">Disease not found</h2>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      {/* Title */}
      <h2 className="text-center fw-bold text-primary mb-4">
        {profile.name} Detailed Overview
      </h2>

      {/* Timeline Section */}
      <div className="card shadow mb-4">
        <div className="card-body">
          <h4 className="fw-bold mb-3">📜 Timeline</h4>
          <ul className="list-group list-group-flush">
            {profile.timeline.map((item, index) => (
              <li key={index} className="list-group-item">
                <strong>{item.phase}:</strong> {item.description}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Line Chart */}
      <div className="card shadow mb-4">
        <div className="card-body">
          <h4 className="fw-bold mb-3">📊 Cases Trend (Last 3 Days)</h4>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={profile.casesTrend}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="cases" stroke="#0d6efd" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="card shadow mb-4">
        <div className="card-body">
          <h4 className="fw-bold mb-3">🧩 Case Distribution</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={profile.distribution}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {profile.distribution.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Extra Indicators */}
      <div className="card shadow mb-4 bg-light">
        <div className="card-body">
          <h4 className="fw-bold mb-3">📌 Epidemiological Indicators</h4>
          <p><strong>Mortality Rate:</strong> {profile.mortalityRate}</p>
          <p><strong>Reproduction Number (R₀):</strong> {profile.r0}</p>
          <p><strong>Vaccine Type:</strong> {profile.vaccine}</p>
        </div>
      </div>

      {/* Back Button */}
      <div className="text-center mb-5">
        <button className="btn btn-secondary" onClick={() => navigate("/user")}>
          Back to Diseases
        </button>
      </div>

    </div>
  );
}

export default DiseaseDetail;