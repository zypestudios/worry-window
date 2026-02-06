import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: "autoUpdate",
            includeAssets: ["icons/icon.svg"],
            minify: false,
            workbox: {
                mode: "development",
                navigateFallback: "/index.html"
            },
            manifest: {
                name: "Worry Window",
                short_name: "Worry Window",
                description: "Schedule your worry time. Dump thoughts now, review them only in your daily window.",
                theme_color: "#0F172A",
                background_color: "#0B1020",
                display: "standalone",
                start_url: "/",
                icons: [
                    {
                        src: "icons/icon.svg",
                        sizes: "512x512",
                        type: "image/svg+xml",
                        purpose: "any"
                    }
                ]
            }
        })
    ]
});
