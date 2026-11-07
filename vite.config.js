import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        web: resolve(import.meta.dirname, "web/index.html"),
        graphicDesign: resolve(import.meta.dirname, "graphic-design/index.html"),
        threeD: resolve(import.meta.dirname, "three-d/index.html"),
      },
    },
  },
});
