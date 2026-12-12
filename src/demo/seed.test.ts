import { beforeEach, describe, expect, it } from "vitest"
import { seedDemoKitchen } from "@/demo/seed"
import { createLocalRepository } from "@/lib/localRepository"

describe("seedDemoKitchen", () => {
  beforeEach(() => localStorage.clear())

  it("fills an empty kitchen with sample recipes, pantry and shopping list", async () => {
    await seedDemoKitchen()
    const repository = createLocalRepository()

    expect(await repository.get("recipes", "demo-recipe-1")).toMatchObject({ title: "Fideus a la cassola" })
    expect(await repository.get("pantry", "demo-pantry-coffee")).toMatchObject({ runningLow: true })
    expect(await repository.get("shopping", "demo-shopping-1")).toMatchObject({ name: "Cafè", done: false })
  })

  it("does not bring back data a visitor has deleted", async () => {
    await seedDemoKitchen()
    await createLocalRepository().remove("recipes", "demo-recipe-1")

    await seedDemoKitchen()

    expect(await createLocalRepository().get("recipes", "demo-recipe-1")).toBeNull()
  })
})
