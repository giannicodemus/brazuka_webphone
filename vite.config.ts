import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server: {
    allowedHosts: ["brazukawebphone.local"],
    host: true,        // permite aceitar requisições externas
    port: 3002         // sua porta
  }

});
