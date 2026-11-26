import { describe, expect, it } from "vitest"
import { normalizeSourceUrl, sourceHost } from "@/lib/sourceUrl"

describe("normalizeSourceUrl", () => {
  it("returns null for empty text", () => {
    expect(normalizeSourceUrl("  ")).toBeNull()
  })

  it("keeps full web links", () => {
    expect(normalizeSourceUrl(" https://www.instagram.com/p/abc/ ")).toBe("https://www.instagram.com/p/abc/")
  })

  it("adds https when the protocol is missing", () => {
    expect(normalizeSourceUrl("receptes.cat/truita")).toBe("https://receptes.cat/truita")
  })

  it.each(["no és un enllaç", "javascript:alert(1)", "localhost", "ftp://files.example.com"])("rejects %j", (text) => {
    expect(normalizeSourceUrl(text)).toBeNull()
  })
})

describe("sourceHost", () => {
  it("shows the site name without www", () => {
    expect(sourceHost("https://www.youtube.com/watch?v=1")).toBe("youtube.com")
  })
})
