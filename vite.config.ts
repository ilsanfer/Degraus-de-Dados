import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "/Degraus-de-Dados/",
  build: {
    outDir: "docs",
    emptyOutDir: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        background: resolve(__dirname, "background.html"),
        editor: resolve(__dirname, "editor.html"),
        log: resolve(__dirname, "log.html"),
      },
    },
  },
});
