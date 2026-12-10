import { screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { RecipePage } from "@/pages/RecipePage"
import { makeRecipe } from "@/test/factories"
import { renderInKitchen } from "@/test/render"

const options = { path: "/receptes/recipe-1", route: "/receptes/:id" }

describe("RecipePage", () => {
  it("shows the recipe and plays its voice note", async () => {
    await renderInKitchen(<RecipePage />, {
      ...options,
      seed: { recipes: [makeRecipe({ hasVoiceNote: true })], voiceNotes: [{ id: "recipe-1", audio: "data:audio/webm;base64,AA" }] },
    })
    expect(await screen.findByRole("heading", { name: "Truita de patates" })).toBeInTheDocument()
    expect(screen.getByText("ceba")).toBeInTheDocument()
    expect(await screen.findByText("Nota de veu", { selector: "h2" })).toBeInTheDocument()
    expect(document.querySelector("audio")).toHaveAttribute("src", "data:audio/webm;base64,AA")
    expect(screen.getByRole("button", { name: "Reprodueix" })).toBeInTheDocument()
    expect(screen.getByRole("slider", { name: "Posició de la nota de veu" })).toBeInTheDocument()
  })

  it("adds the ingredients to the shopping list", async () => {
    const { user, repository } = await renderInKitchen(<RecipePage />, { ...options, seed: { recipes: [makeRecipe()] } })
    await user.click(await screen.findByRole("button", { name: "Afegeix-los a la llista" }))
    expect(await screen.findByRole("status")).toHaveTextContent("Afegits 3 ingredients a la llista")
    const names: string[] = []
    repository.subscribe("shopping", (items) => names.push(...items.map((item) => item.name)), () => {})()
    expect(names).toEqual(["patates", "ous", "ceba"])
  })

  it("links to the original recipe and marks it as favourite", async () => {
    const { user, repository } = await renderInKitchen(<RecipePage />, {
      ...options,
      seed: { recipes: [makeRecipe({ sourceUrl: "https://www.receptes.cat/truita" })] },
    })
    expect(await screen.findByRole("link", { name: /Mira la recepta original/ })).toHaveAttribute("href", "https://www.receptes.cat/truita")
    const heart = screen.getByRole("button", { name: "Preferida" })
    expect(heart).toHaveAttribute("aria-pressed", "false")
    await user.click(heart)
    await expect(repository.get("recipes", "recipe-1")).resolves.toMatchObject({ favorite: true })
    expect(await screen.findByRole("button", { name: "Preferida", pressed: true })).toBeInTheDocument()
  })

  it("deletes the recipe after confirming", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true)
    const { user, repository } = await renderInKitchen(<RecipePage />, { ...options, seed: { recipes: [makeRecipe()] } })
    await user.click(await screen.findByRole("button", { name: "Esborra la recepta" }))
    expect(await screen.findByText("Fora de la pàgina")).toBeInTheDocument()
    await expect(repository.get("recipes", "recipe-1")).resolves.toBeNull()
  })
})
