import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import DashboardRoutes from "./dashboard/DashboardRoutes";
import { LanguageProvider } from "./dashboard/i18n";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider>
      <BrowserRouter>
        <DashboardRoutes />
      </BrowserRouter>
    </LanguageProvider>
  </React.StrictMode>
);
