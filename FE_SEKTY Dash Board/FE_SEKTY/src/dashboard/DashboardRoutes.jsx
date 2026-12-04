
import { Navigate, Route, Routes } from "react-router-dom";

import "./dashboard.css";

import { p } from "./config";

import Layout from "./components/Layout";
import DataPage from "./components/DataPage";

import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

const DATA_PAGES = [
  "riders",
  "drivers",
  "applications",
  "requests",
  "complaints",
  "rides",
  "routes",
  "notifications",
  "reviews",
  "admin",
  "audit",
];

export default function DashboardRoutes() {
  return (
    <Routes>
      {/* All dashboard pages are open in demo mode */}
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />

        {DATA_PAGES.map((name) => (
          <Route
            key={name}
            path={name}
            element={
              <DataPage
                key={name}
                name={name}
              />
            }
          />
        ))}

        <Route
          path="reports"
          element={<Reports />}
        />

        <Route
          path="settings"
          element={<Settings />}
        />
      </Route>

      {/* Redirect login and unknown routes to dashboard */}
      <Route
        path="login"
        element={<Navigate to={p("/")} replace />}
      />

      <Route
        path="*"
        element={<Navigate to={p("/")} replace />}
      />
    </Routes>
  );
}
