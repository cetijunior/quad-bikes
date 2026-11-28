import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Keep the client bundle small; images are served from /media, not inlined.
    assetsInlineLimit: 2048,
  },
});
