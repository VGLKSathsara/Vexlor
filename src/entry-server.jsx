import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { isOfferActive } from "./data/pricing.js";
import { siteStructuredData } from "./data/seo.js";

export function render() {
  return {
    html: renderToString(<App initialOfferActive={isOfferActive()} />),
    structuredData: siteStructuredData(),
  };
}
