import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Instructions from "./components/Instructions";
import PartsFind from "./components/PartsFind";
import Reminder from "./components/Reminder";
import ErrorCheck from "./components/ErrorCheck";
import Shops from "./components/Shops";
import Dispatching from "./components/Dispatching";

function App() {
  return (
    <Router>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar />
        <div style={{ flex: 1, padding: "32px 24px" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/instructions" element={<Instructions />} />
            <Route path="/parts-find" element={<PartsFind />} />
            <Route path="/reminder" element={<Reminder />} />
            <Route path="/error-check" element={<ErrorCheck />} />
            <Route path="/shops" element={<Shops />} />
            <Route path="/dispatching" element={<Dispatching />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
