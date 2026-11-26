import { describe, expect, it } from "vitest"
import { blobToDataUrl, fitsInStorage, formatDuration, scaledSize } from "@/lib/media"

describe("formatDuration", () => {
  it.each([
    [0, "0:00"],
    [5.9, "0:05"],
    [65, "1:05"],
    [-3, "0:00"],
  ])("formats %d seconds as %s", (seconds, expected) => {
    expect(formatDuration(seconds)).toBe(expected)
  })
})

describe("scaledSize", () => {
  it("shrinks the longest side and never enlarges", () => {
    expect(scaledSize(1800, 1200, 900)).toEqual({ width: 900, height: 600 })
    expect(scaledSize(400, 300, 900)).toEqual({ width: 400, height: 300 })
  })
})

describe("fitsInStorage", () => {
  it("rejects data that would not fit in a document", () => {
    expect(fitsInStorage("a".repeat(1000))).toBe(true)
    expect(fitsInStorage("a".repeat(1_000_000))).toBe(false)
  })
})

describe("blobToDataUrl", () => {
  it("reads a blob as a data url", async () => {
    await expect(blobToDataUrl(new Blob(["hola"], { type: "text/plain" }))).resolves.toBe("data:text/plain;base64,aG9sYQ==")
  })
})
