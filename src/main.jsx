import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/global.css";
import "./styles/motion.css";
import "./styles/showcase.css";

const root = document.getElementById("root");
// Reuse the prerendered offer snapshot for the first hydration render.
const snapshot = root.querySelector('#prices')?.dataset.offerActive;
const initialOfferActive = snapshot === undefined ? undefined : snapshot === 'true';
const app = <React.StrictMode><App initialOfferActive={initialOfferActive} /></React.StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
