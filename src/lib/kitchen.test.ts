import { describe, expect, it } from "vitest"
import { generateKitchenCode, normalizeKitchenCode } from "@/lib/kitchen"

describe("generateKitchenCode", () => {
  it("builds a 20 character code without ambiguous characters", () => {
    const code = generateKitchenCode()
    expect(code).toHaveLength(20)
    expect(code).toMatch(/^[a-hj-km-np-z2-9]+$/)
  })

  it("maps random bytes onto the alphabet", () => {
    expect(generateKitchenCode((length) => new Uint8Array(length))).toBe("a".repeat(20))
  })
})

describe("normalizeKitchenCode", () => {
  it("removes spaces and lowercases pasted codes", () => {
    expect(normalizeKitchenCode(" AbC d23 \n")).toBe("abcd23")
  })
})
