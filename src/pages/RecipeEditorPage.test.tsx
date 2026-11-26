import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { RecipeEditorPage } from "@/pages/RecipeEditorPage"
import { makeRecipe } from "@/test/factories"
import { renderInKitchen } from "@/test/render"

describe("RecipeEditorPage", () => {
  it("asks for a title before saving", async () => {
    const { user } = await renderInKitchen(<RecipeEditorPage />, { path: "/receptes/nova", route: "/receptes/nova" })
    await user.click(screen.getByRole("button", { name: "Desa la recepta" }))
    expect(screen.getByRole("alert")).toHaveTextContent("Posa-li un títol a la recepta")
  })

  it("saves a new recipe with its ingredients and main ingredients", async () => {
    const { user, repository } = await renderInKitchen(<RecipeEditorPage />, { path: "/receptes/nova", route: "/receptes/nova" })
    await user.type(screen.getByLabelText("Títol"), "Hummus")
    await user.type(screen.getByLabelText(/Ingredients/), "cigrons{enter}tahina")
    await user.click(screen.getByRole("button", { name: "Cigrons" }))
    await user.click(screen.getByRole("button", { name: "Verdura" }))
    await user.type(screen.getByLabelText("Temps (minuts)"), "10")
    await user.click(screen.getByRole("button", { name: "Desa la recepta" }))

    expect(await screen.findByText("Fora de la pàgina")).toBeInTheDocument()
    const saved: unknown[] = []
    repository.subscribe("recipes", (items) => saved.push(...items), () => {})()
    expect(saved).toEqual([
      expect.objectContaining({ title: "Hummus", ingredients: ["cigrons", "tahina"], mainIngredients: ["chickpeas", "vegetables"], minutes: 10, authorName: "Cuinera" }),
    ])
  })

  it("saves an external recipe as a favourite", async () => {
    const { user, repository } = await renderInKitchen(<RecipeEditorPage />, { path: "/receptes/nova", route: "/receptes/nova" })
    await user.type(screen.getByLabelText("Títol"), "Ramen")
    await user.type(screen.getByLabelText(/Enllaç/), "youtube.com/watch?v=abc")
    await user.click(screen.getByRole("checkbox", { name: "Preferida" }))
    await user.click(screen.getByRole("button", { name: "Desa la recepta" }))

    expect(await screen.findByText("Fora de la pàgina")).toBeInTheDocument()
    const saved: unknown[] = []
    repository.subscribe("recipes", (items) => saved.push(...items), () => {})()
    expect(saved).toEqual([expect.objectContaining({ title: "Ramen", sourceUrl: "https://youtube.com/watch?v=abc", favorite: true })])
  })

  it("edits an existing recipe", async () => {
    const { user, repository } = await renderInKitchen(<RecipeEditorPage />, {
      path: "/receptes/recipe-1/edita",
      route: "/receptes/:id/edita",
      seed: { recipes: [makeRecipe()] },
    })
    const title = await screen.findByLabelText("Títol")
    await user.clear(title)
    await user.type(title, "Truita de l'àvia")
    await user.click(screen.getByRole("button", { name: "Desa la recepta" }))
    await screen.findByText("Fora de la pàgina")
    await expect(repository.get("recipes", "recipe-1")).resolves.toMatchObject({ title: "Truita de l'àvia", createdAt: 1 })
  })
})
