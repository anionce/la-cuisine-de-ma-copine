import { describe, expect, it, vi } from "vitest"
import { createLocalRepository } from "@/lib/localRepository"
import { makePantryItem } from "@/test/factories"

describe("createLocalRepository", () => {
  it("notifies subscribers with current and updated items", async () => {
    const repository = createLocalRepository()
    const onChange = vi.fn()
    const unsubscribe = repository.subscribe("pantry", onChange, vi.fn())
    expect(onChange).toHaveBeenLastCalledWith([])

    await repository.save("pantry", makePantryItem())
    expect(onChange).toHaveBeenLastCalledWith([makePantryItem()])

    unsubscribe()
    await repository.remove("pantry", "pantry-1")
    expect(onChange).toHaveBeenCalledTimes(2)
  })

  it("replaces items with the same id and reads them back", async () => {
    const repository = createLocalRepository()
    await repository.save("pantry", makePantryItem())
    await repository.save("pantry", makePantryItem({ runningLow: true }))
    await expect(repository.get("pantry", "pantry-1")).resolves.toEqual(makePantryItem({ runningLow: true }))
    await expect(repository.get("pantry", "missing")).resolves.toBeNull()
  })
})
