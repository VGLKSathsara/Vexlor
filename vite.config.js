import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: root + "index.html",
        premiumLotCalculator: root + "premium-lot-calculator.html",
        lySweetHouse: root + "ly-sweet-house.html",
        kadadevSadaluva: root + "kadadev-sadaluva.html",
      },
    },
  },
});
