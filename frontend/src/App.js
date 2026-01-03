import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Search from "./pages/Search";
import Playlist from "./pages/Playlist";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("authUser")
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem("authUser"));
    };

    window.addEventListener("storage", handleStorageChange);
    handleStorageChange();

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <BrowserRouter>
      <Routes>

        {/* REGISTER */}
        <Route path="/register" element={<Register />} />

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* SEARCH */}
        <Route
          path="/search"
          element={isLoggedIn ? <Search /> : <Navigate to="/login" replace />}
        />

        {/* PLAYLIST */}
        <Route
          path="/playlist"
          element={isLoggedIn ? <Playlist /> : <Navigate to="/login" replace />}
        />

        {/* ROOT */}
        <Route path="/" element={<Navigate to="/register" replace />} />

        {/* FALLBACK */}
        <Route
          path="*"
          element={<Navigate to={isLoggedIn ? "/search" : "/login"} replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}
