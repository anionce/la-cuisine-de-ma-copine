import path from "node:path"
import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const FIREBASE_KEYS = ["API_KEY", "AUTH_DOMAIN", "PROJECT_ID", "STORAGE_BUCKET", "MESSAGING_SENDER_ID", "APP_ID"]

const withoutFirebase = Object.fromEntries(
  FIREBASE_KEYS.map((key) => [`import.meta.env.VITE_FIREBASE_${key}`, JSON.stringify("")]),
)

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  define: mode === "demo" ? withoutFirebase : {},
  envDir: process.env.VITEST ? false : undefined,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    execArgv: ["--no-experimental-webstorage"],
  },
}))
