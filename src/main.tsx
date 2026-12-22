import * as React from "react";
import { createRoot } from "react-dom/client";
import { BrandingThemeProvider } from "@/features/theme";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrandingThemeProvider>
      <App />
    </BrandingThemeProvider>
  </React.StrictMode>
);
