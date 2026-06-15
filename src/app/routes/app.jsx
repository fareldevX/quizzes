import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/main-layout";
import LandingPage from "../../features/landing/landing-page";
import DashboardLayout from "../layouts/dashboard-layout";

import Login from "../../features/auth/login";
import Register from "../../features/auth/register";

import Dashboard from "../../features/dashboard/dashboard";
import Questions from "../../features/dashboard/question";

function App() {
  return (
    <Routes>
      <Route path="" element={<MainLayout />}>
        <Route index element={<LandingPage />} />
      </Route>

      <Route path="register" element={<Register />} />
      <Route path="login" element={<Login />} />

      <Route path="dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="learn/question" element={<Questions />} />
      </Route>
    </Routes>
  );
}

export default App;
