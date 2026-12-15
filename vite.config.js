import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: "serve",
    },

    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(import.meta.dirname, "src"),
            "@apis": path.resolve(import.meta.dirname, "src/apis"),
            "@components": path.resolve(import.meta.dirname, "src/components"),
            "@style": path.resolve(import.meta.dirname, "src/assets/styles"),
            "@icons": path.resolve(import.meta.dirname, "src/assets/icons"),
            "@contexts": path.resolve(import.meta.dirname, "src/contexts"),
            "@hooks": path.resolve(import.meta.dirname, "src/hooks"),
            "@schemas": path.resolve(import.meta.dirname, "src/schemas"),
            "@pages": path.resolve(import.meta.dirname, "src/pages"),
        },
    },
});
