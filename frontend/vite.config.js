import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev server proxies /api -> backend so the frontend can use relative URLs.
// In Docker, set VITE_PROXY_TARGET=http://backend:4000.
const proxyTarget = process.env.VITE_PROXY_TARGET || "http://localhost:4000";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      "/api": {
        target: proxyTarget,
        changeOrigin: true,
      },
      // uploaded files (G2) are served by the backend
      "/uploads": {
        target: proxyTarget,
        changeOrigin: true,
      },
    },
  },
});
