export type KitchenViewInput = {
  ownKitchenId: string | null
  isAdmin: boolean
  adminChoice: string | null
  picking: boolean
}

export type KitchenView =
  | { kind: "kitchen"; kitchenId: string; canEdit: boolean }
  | { kind: "picker" }
  | { kind: "setup" }

export const resolveKitchenView = ({ ownKitchenId, isAdmin, adminChoice, picking }: KitchenViewInput): KitchenView => {
  if (isAdmin && picking) return { kind: "picker" }
  if (isAdmin && adminChoice && adminChoice !== ownKitchenId) return { kind: "kitchen", kitchenId: adminChoice, canEdit: false }
  if (ownKitchenId) return { kind: "kitchen", kitchenId: ownKitchenId, canEdit: true }
  return isAdmin ? { kind: "picker" } : { kind: "setup" }
}
