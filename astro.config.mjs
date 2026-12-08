import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    site: "https://esnvirgile.github.io",
    base: "/Portfolio",
    output: "static",
    trailingSlash: "always",
    vite: {
        plugins: [tailwindcss()],
    },
});
