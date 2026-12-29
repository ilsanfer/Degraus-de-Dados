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
        mesa: resolve(__dirname, "mesa.html"),
        log: resolve(__dirname, "log.html"),
        rolagem: resolve(__dirname, "rolagem.html"),
        balao: resolve(__dirname, "balao.html"),
        bandeiras: resolve(__dirname, "bandeiras.html"),
        macros: resolve(__dirname, "macros.html"),
        condicoes: resolve(__dirname, "condicoes.html"),
      },
    },
  },
});
