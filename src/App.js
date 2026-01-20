import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Assistant from "./pages/Assistant";
import TeacherLogin from "./pages/TeacherLogin"; // new import
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home page */}
        <Route path="/" element={<Home />} />

        {/* Assistant page */}
        <Route path="/assistant" element={<Assistant />} />

        {/* Teacher Login page */}
        <Route path="/login" element={<TeacherLogin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
