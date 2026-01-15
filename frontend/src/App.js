

import React from "react";
import { Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";
import AuthLayout from "./layouts/AuthLayout";

import Dashboard from "./pages/Dashboard";
import DataUpload from "./pages/DataUpload";
import Predictions from "./pages/Predictions";
import Classification from "./pages/Classification";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PrivateRoute from "./components/PrivateRoute";
import LandingPage from "./pages/LandingPage";

export default function App() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
      </Route>

      {/* Main Dashboard Layout with Sidebar + Navbar */}
       {/* Protected Dashboard Layout */}
       <Route path="/" element={<LandingPage />}></Route>
      <Route element={<PrivateRoute />}></Route>
      <Route path="/dash" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="upload" element={<DataUpload />} />
        <Route path="predictions" element={<Predictions />} />
        <Route path="classification" element={<Classification />} />
        <Route path="reports" element={<Reports />} />
      </Route>
    </Routes>
  );
}
