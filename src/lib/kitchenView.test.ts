import { describe, expect, it } from "vitest"
import { resolveKitchenView, type KitchenViewInput } from "@/lib/kitchenView"

const member: KitchenViewInput = { ownKitchenId: "own", isAdmin: false, adminChoice: null, picking: false }
const admin: KitchenViewInput = { ...member, isAdmin: true }

describe("resolveKitchenView", () => {
  it("opens a member's own kitchen with editing", () => {
    expect(resolveKitchenView(member)).toEqual({ kind: "kitchen", kitchenId: "own", canEdit: true })
  })

  it("ignores admin choices for people who are not admins", () => {
    expect(resolveKitchenView({ ...member, adminChoice: "other", picking: true })).toEqual({ kind: "kitchen", kitchenId: "own", canEdit: true })
  })

  it("sends new users without a kitchen to the setup", () => {
    expect(resolveKitchenView({ ...member, ownKitchenId: null })).toEqual({ kind: "setup" })
  })

  it("shows the picker to an admin without a kitchen or choice", () => {
    expect(resolveKitchenView({ ...admin, ownKitchenId: null })).toEqual({ kind: "picker" })
  })

  it("lets an admin with a kitchen open the picker", () => {
    expect(resolveKitchenView({ ...admin, picking: true })).toEqual({ kind: "picker" })
  })

  it("opens another kitchen read-only for an admin", () => {
    expect(resolveKitchenView({ ...admin, adminChoice: "other" })).toEqual({ kind: "kitchen", kitchenId: "other", canEdit: false })
  })

  it("opens the admin's own kitchen with editing when chosen", () => {
    expect(resolveKitchenView({ ...admin, adminChoice: "own" })).toEqual({ kind: "kitchen", kitchenId: "own", canEdit: true })
  })
})
