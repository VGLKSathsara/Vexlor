import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { serviceStructuredData } from "./data/seo.js";

export function render() {
  return { html: renderToString(<App />), services: serviceStructuredData() };
}
