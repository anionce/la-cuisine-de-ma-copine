import { describe, expect, it } from "vitest"
import { blobToDataUrl, fitsInStorage, formatDuration, MAX_VOICE_NOTE_SECONDS, progressPercent, scaledSize, VOICE_NOTE_BITS_PER_SECOND } from "@/lib/media"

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

describe("voice note limits", () => {
  it("leave room for the longest voice note in storage", () => {
    const bytes = (VOICE_NOTE_BITS_PER_SECOND / 8) * MAX_VOICE_NOTE_SECONDS
    const base64Chars = Math.ceil(bytes / 3) * 4
    expect(fitsInStorage("x".repeat(base64Chars + 100))).toBe(true)
  })
})

describe("progressPercent", () => {
  it("returns how far the audio has played", () => {
    expect(progressPercent(15, 60)).toBe(25)
  })

  it("is zero while the duration is unknown", () => {
    expect(progressPercent(5, Number.POSITIVE_INFINITY)).toBe(0)
    expect(progressPercent(5, 0)).toBe(0)
  })

  it("never goes past the end", () => {
    expect(progressPercent(70, 60)).toBe(100)
  })
})
