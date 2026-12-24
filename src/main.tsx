import { createRoot } from "react-dom/client";
import "@fontsource/manrope/latin-200.css";
import "@fontsource/manrope/latin-300.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/manrope/latin-800.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./styles.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(<App />);
