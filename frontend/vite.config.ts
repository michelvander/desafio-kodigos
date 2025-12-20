import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,      // 🔴 OBRIGATÓRIO
    port: 4173
  },
  preview: {
    host: true,      // 🔴 OBRIGATÓRIO
    port: 4173
  }
});