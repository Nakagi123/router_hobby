import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css"; // Import the CSS file

function Home() {
  return (
    <div className="page">
      <h1>Welcome to My Page 🌸</h1>
      <p>
        Hi! I’m <strong>Naka</strong> — a high school student who loves F1, football,
        and books. I also dream of writing a romance novel someday 💕
      </p>
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <h1>About Me 💖</h1>
      <p>
        I’m passionate about stories that make your heart race. I love exploring
        creative worlds, learning React, and building cool things on the web ✨
      </p>
    </div>
  );
}

function Hobbies() {
  return (
    <div className="page">
      <h1>My Hobbies 🌟</h1>
      <ul>
        <li>📖 Reading romance and fantasy books</li>
        <li>🏎️ Watching Formula 1</li>
        <li>⚽ Playing and watching football</li>
        <li>🎮 Building worlds in Minecraft</li>
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/hobbies" className="nav-link">Hobbies</Link>
      </nav>

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/hobbies" element={<Hobbies />} />
      </Routes>
    </Router>
  );
}
