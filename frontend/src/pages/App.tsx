import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import Login from "./login";
import Signup from "./signup";
import * as React from "react";

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      <Route
        path="/"
        element={token ? <Home /> : <Navigate to="/login" replace />}
      />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}
