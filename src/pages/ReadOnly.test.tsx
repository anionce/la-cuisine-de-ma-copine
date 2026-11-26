import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { RecipeEditorPage } from "@/pages/RecipeEditorPage"
import { RecipePage } from "@/pages/RecipePage"
import { RecipesPage } from "@/pages/RecipesPage"
import { ShoppingPage } from "@/pages/ShoppingPage"
import { makePantryItem, makeRecipe, makeShoppingItem } from "@/test/factories"
import { renderInKitchen } from "@/test/render"

describe("read-only kitchen", () => {
  it("shows recipes without editing actions", async () => {
    await renderInKitchen(<RecipesPage />, { canEdit: false, seed: { recipes: [makeRecipe()] } })
    expect(await screen.findByRole("heading", { name: "Truita de patates" })).toBeInTheDocument()
    expect(screen.queryByRole("link", { name: "Nova recepta" })).not.toBeInTheDocument()
  })

  it("hides edit, delete and add-to-list on a recipe", async () => {
    await renderInKitchen(<RecipePage />, { canEdit: false, path: "/receptes/recipe-1", route: "/receptes/:id", seed: { recipes: [makeRecipe()] } })
    expect(await screen.findByRole("heading", { name: "Truita de patates" })).toBeInTheDocument()
    expect(screen.queryByRole("link", { name: "Edita la recepta" })).not.toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Esborra la recepta" })).not.toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Afegeix-los a la llista" })).not.toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Preferida" })).not.toBeInTheDocument()
  })

  it("blocks the editor", async () => {
    await renderInKitchen(<RecipeEditorPage />, { canEdit: false, path: "/receptes/nova", route: "/receptes/nova" })
    expect(screen.getByText("En mode lectura no es poden editar receptes")).toBeInTheDocument()
  })

  it("shows the shopping list without changing it", async () => {
    await renderInKitchen(<ShoppingPage />, { canEdit: false, seed: { shopping: [makeShoppingItem()], pantry: [makePantryItem()] } })
    expect(await screen.findByRole("checkbox", { name: "Llet" })).toBeDisabled()
    expect(screen.queryByLabelText("Afegeix a la llista")).not.toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "S'acaba" })).not.toBeInTheDocument()
    expect(screen.queryByRole("button", { name: /Treu/ })).not.toBeInTheDocument()
  })
})
