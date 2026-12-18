import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { PAGES } from "./pages/registry.jsx";
import "./styles/global.css";
import "./styles/motion.css";
import "./styles/showcase.css";
import "./styles/servicepage.css";

const root = document.getElementById("root");
const slug = root?.dataset.page;
const page = PAGES[slug];
if (!page) throw new Error(`Unknown service page: ${slug}`);

const app = <React.StrictMode><page.Component /></React.StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
