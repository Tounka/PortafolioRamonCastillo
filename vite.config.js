import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  plugins: [react()],
  /* GitHub Pages publica el sitio dentro de una carpeta con el nombre del repositorio. */
  base: command === "build" ? "/PortafolioRamonCastillo/" : "/",
  server: { port: 3001, open: true },
}));
