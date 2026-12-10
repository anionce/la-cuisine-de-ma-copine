import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { HouseIdeaPage } from "@/pages/HouseIdeaPage"
import { renderInKitchen } from "@/test/render"

const route = "/idees/:id"

describe("HouseIdeaPage", () => {
  it("shows the ingredients and the steps of a house idea", async () => {
    await renderInKitchen(<HouseIdeaPage />, { path: "/idees/hummus", route })
    expect(screen.getByRole("heading", { name: "Hummus" })).toBeInTheDocument()
    expect(screen.getByText("tahina")).toBeInTheDocument()
    expect(screen.getAllByRole("listitem").length).toBeGreaterThan(4)
    expect(screen.getByRole("heading", { name: "Com es fa" })).toBeInTheDocument()
  })

  it("adds its ingredients to the shopping list", async () => {
    const { user } = await renderInKitchen(<HouseIdeaPage />, { path: "/idees/hummus", route })
    await user.click(screen.getByRole("button", { name: "Afegeix-los a la llista" }))
    expect(await screen.findByRole("status")).toHaveTextContent("Afegits 4 ingredients a la llista")
  })

  it("says so when the idea does not exist", async () => {
    await renderInKitchen(<HouseIdeaPage />, { path: "/idees/res", route })
    expect(screen.getByText("Aquesta idea no existeix")).toBeInTheDocument()
  })
})
