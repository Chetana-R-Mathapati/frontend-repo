import React, { useEffect, useState } from "react";
import "./NewsPage.css";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    severity: "Low",
  });

  useEffect(() => {
    fetchNews();

    // Listen for real-time updates
    socket.on("newsUpdate", (newItem) => {
      setNews((prev) => [newItem, ...prev]);
    });

    return () => socket.off("newsUpdate");
  }, []);

  const fetchNews = async () => {
    const res = await axios.get("http://localhost:5000/api/news");
    setNews(res.data);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Send through socket instead of axios
    socket.emit("newNews", form);

    setForm({
      title: "",
      description: "",
      location: "",
      severity: "Low",
    });
  };

  return (
    <div className="news-container">
      <h1>Real-Time News & Outbreak Updates</h1>

      <form className="news-form" onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({...form, title: e.target.value})}
        />
        <input
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({...form, location: e.target.value})}
        />
        <select
          value={form.severity}
          onChange={(e) => setForm({...form, severity: e.target.value})}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({...form, description: e.target.value})}
        />
        <button type="submit">Publish</button>
      </form>

      <div className="news-list">
        {news.map((item) => (
          <div className={`news-card ${item.severity}`} key={item._id}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span>{item.location}</span>
            <span className="severity">{item.severity}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsPage;