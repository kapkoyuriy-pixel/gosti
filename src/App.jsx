import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Guests from "./pages/Guests";
import Ministry from "./pages/Ministry"; // <--- ДОДАЙ ЦЕЙ ІМПОРТ

// Тепер сторінка "Про мене" може залишитися заглушкою, або теж винесеш її пізніше
const About = () => (
  <div className="pt-32 px-10 text-center">
    <h1 className="text-4xl font-bold">Про мене</h1>
    <p className="text-gray-400 mt-4">Інформація скоро з'явиться...</p>
  </div>
);
function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-darkBg text-white font-sans selection:bg-turquoise/30">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/guests" element={<Guests />} />
          <Route path="/ministry" element={<Ministry />} />{" "}
          {/* <--- ТУТ ТЕПЕР НОВИЙ КОМПОНЕНТ */}
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
