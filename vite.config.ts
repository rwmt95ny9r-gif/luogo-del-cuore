import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: ["index.html", "impressum.html", "datenschutz.html", "menschen.html"],
    },
  },
});
