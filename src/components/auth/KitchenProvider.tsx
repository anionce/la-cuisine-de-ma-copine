import type { ReactNode } from "react"
import { KitchenContext, type KitchenContextValue } from "@/hooks/useKitchen"
import { useKitchenSync } from "@/hooks/useKitchenSync"

type Props = {
  value: KitchenContextValue
  children: ReactNode
}

export const KitchenProvider = ({ value, children }: Props) => {
  useKitchenSync(value.repository)
  return <KitchenContext value={value}>{children}</KitchenContext>
}
