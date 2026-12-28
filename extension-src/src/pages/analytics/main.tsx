import React from "react";
import { createRoot } from "react-dom/client";
import "@/tokens.css";
import { initI18n } from "@/lib/i18n";
import { startTheme } from "@/lib/storage";
import { App } from "./App";

await Promise.all([initI18n(), startTheme()]);
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);