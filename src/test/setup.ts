import "@testing-library/jest-dom/vitest"
import { cleanup } from "@testing-library/react"
import { afterEach } from "vitest"
import { useKitchenStore } from "@/store/useKitchenStore"

afterEach(() => {
  cleanup()
  localStorage.clear()
  useKitchenStore.getState().reset()
})
