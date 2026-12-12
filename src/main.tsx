import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { App } from "@/App"
import { seedDemoKitchen } from "@/demo/seed"
import "@/index.css"

const root = document.getElementById("root")
if (!root) throw new Error("Root element not found")

if (import.meta.env.MODE === "demo") await seedDemoKitchen()

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
