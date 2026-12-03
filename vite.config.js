import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages base path = repository name
export default defineConfig({
  base: "/motion-craft-bd-portfolio/",
  plugins: [react()],
});
