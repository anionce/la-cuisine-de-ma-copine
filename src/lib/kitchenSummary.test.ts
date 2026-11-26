import { describe, expect, it } from "vitest"
import { toKitchenSummary } from "@/lib/kitchen"

describe("toKitchenSummary", () => {
  it("counts members and keeps the creation date", () => {
    expect(toKitchenSummary("abc", { members: ["a", "b"], createdAt: 5 })).toEqual({ id: "abc", memberCount: 2, createdAt: 5 })
  })

  it("tolerates malformed documents", () => {
    expect(toKitchenSummary("abc", { members: "x" })).toEqual({ id: "abc", memberCount: 0, createdAt: 0 })
  })
})
