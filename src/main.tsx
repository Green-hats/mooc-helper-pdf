import * as React from "react";
import { createRoot } from "react-dom/client";
import { BrandingProvider } from "@/features/theme";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrandingProvider>
      <App />
    </BrandingProvider>
  </React.StrictMode>
);
