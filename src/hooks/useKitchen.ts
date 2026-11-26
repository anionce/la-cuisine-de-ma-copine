import { createContext, use } from "react"
import type { KitchenRepository } from "@/lib/repository"

export type KitchenContextValue = {
  repository: KitchenRepository
  authorName: string
  inviteCode: string | null
  signOut: (() => Promise<void>) | null
  canEdit: boolean
  switchKitchen: (() => void) | null
}

export const KitchenContext = createContext<KitchenContextValue | null>(null)

export const useKitchen = () => {
  const kitchen = use(KitchenContext)
  if (!kitchen) throw new Error("useKitchen needs a KitchenProvider")
  return kitchen
}
