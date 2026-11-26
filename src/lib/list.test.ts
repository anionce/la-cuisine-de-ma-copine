import { describe, expect, it } from "vitest"
import { toggleInList } from "@/lib/list"

describe("toggleInList", () => {
  it("adds a value that is not in the list", () => {
    expect(toggleInList(["pasta"], "rice")).toEqual(["pasta", "rice"])
  })

  it("removes a value that is already in the list", () => {
    expect(toggleInList(["pasta", "rice"], "pasta")).toEqual(["rice"])
  })

  it("does not change the original list", () => {
    const list = ["pasta"]
    toggleInList(list, "rice")
    expect(list).toEqual(["pasta"])
  })
})
