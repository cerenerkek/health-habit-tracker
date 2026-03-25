import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import Sidebar from "./components/layout/Sidebar";

// Landing page removed (2026-02-04)
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Habits from "./pages/Habits";
import Sleep from "./pages/Sleep";
import Exercise from "./pages/Exercise";
import Calories from "./pages/Calories";
import Period from "./pages/Period";

import "./index.css";
import "./App.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Navbar
        toggleSidebar={() => setSidebarOpen((s) => !s)}
        sidebarOpen={sidebarOpen}
      />
      <div className="app-layout" style={{ display: "flex" }}>
        <Sidebar open={sidebarOpen} />
        <div className="main-content" style={{ flex: 1 }}>
          <Routes>
            {/* Uygulama varsayılan rotası artık Home; tüm sayfalar giriş olmadan görülebilir */}
            {/* Landing route removed */}
            <Route path="/" element={<Home />} />

            {/* Korumalı rotalar (geçici olarak erişim kontrolü devre dışı) */}
            <Route
              path="/profile"
              element={<ProtectedRoute element={<Profile />} />}
            />
            <Route
              path="/habits"
              element={<ProtectedRoute element={<Habits />} />}
            />
            <Route
              path="/sleep"
              element={<ProtectedRoute element={<Sleep />} />}
            />
            <Route
              path="/exercise"
              element={<ProtectedRoute element={<Exercise />} />}
            />
            <Route
              path="/calories"
              element={<ProtectedRoute element={<Calories />} />}
            />
            <Route
              path="/period"
              element={<ProtectedRoute element={<Period />} />}
            />

            {/* Tanımlanmayan rotalar */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
