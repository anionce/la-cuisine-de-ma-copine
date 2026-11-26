import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { RecipesPage } from "@/pages/RecipesPage"
import { makeRecipe } from "@/test/factories"
import { renderInKitchen } from "@/test/render"

describe("RecipesPage", () => {
  it("invites to add the first recipe when the book is empty", async () => {
    await renderInKitchen(<RecipesPage />)
    expect(await screen.findByText("Encara no hi ha cap recepta")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Nova recepta" })).toHaveAttribute("href", "/receptes/nova")
  })

  it("filters recipes by ingredient", async () => {
    const { user } = await renderInKitchen(<RecipesPage />, {
      seed: { recipes: [makeRecipe(), makeRecipe({ id: "hummus", title: "Hummus", ingredients: ["cigrons", "tahina"] })] },
    })
    await user.type(screen.getByRole("searchbox", { name: "Busca una recepta" }), "cigrons")
    expect(screen.getByRole("heading", { name: "Hummus" })).toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: "Truita de patates" })).not.toBeInTheDocument()
  })

  it("shows only favourite recipes when asked", async () => {
    const { user } = await renderInKitchen(<RecipesPage />, {
      seed: { recipes: [makeRecipe(), makeRecipe({ id: "ramen", title: "Ramen", favorite: true, sourceUrl: "https://youtube.com/watch?v=1" })] },
    })
    await user.click(await screen.findByRole("button", { name: "Només preferides" }))
    expect(screen.getByRole("heading", { name: "Ramen" })).toBeInTheDocument()
    expect(screen.getByText("youtube.com")).toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: "Truita de patates" })).not.toBeInTheDocument()
  })
})
