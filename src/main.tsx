import * as React from "react";
import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "@/components";
import { BrandingThemeProvider } from "@/features/theme";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrandingThemeProvider>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </BrandingThemeProvider>
  </React.StrictMode>
);
