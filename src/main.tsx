import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/shared.css";
import { App } from "./App";

// StrictMode is intentionally omitted: its dev-only double-invoke of effects
// and renders would double every console log and the initial data fetch,
// muddying the render/network counts this app is built to demonstrate.
createRoot(document.getElementById("root")!).render(<App />);
