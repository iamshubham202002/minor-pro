import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import AnalyzePage from "./pages/AnalyzePage";
import ModelsPage from "./pages/ModelsPage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/"        element={<HomePage />} />
          <Route path="/analyze" element={<AnalyzePage />} />
          <Route path="/models"  element={<ModelsPage />} />
          <Route path="/about"   element={<AboutPage />} />
        </Routes>
      </main>
    </div>
  );
}
