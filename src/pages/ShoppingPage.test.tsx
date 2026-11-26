import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { ShoppingPage } from "@/pages/ShoppingPage"
import { makePantryItem } from "@/test/factories"
import { renderInKitchen } from "@/test/render"

describe("ShoppingPage", () => {
  it("adds items, checks them and clears the bought ones", async () => {
    const { user } = await renderInKitchen(<ShoppingPage />)
    await user.type(screen.getByLabelText("Afegeix a la llista"), "Llet{enter}")

    const milk = await screen.findByRole("checkbox", { name: "Llet" })
    expect(screen.getByRole("link", { name: "Busca Llet a Bonpreu" })).toHaveAttribute("href", expect.stringContaining("q=Llet"))

    await user.click(milk)
    expect(milk).toBeChecked()
    await user.click(screen.getByRole("button", { name: "Esborra els comprats" }))
    expect(screen.queryByRole("checkbox", { name: "Llet" })).not.toBeInTheDocument()
  })

  it("moves a habitual product to the list when it runs low and restocks it once bought", async () => {
    const { user } = await renderInKitchen(<ShoppingPage />, { seed: { pantry: [makePantryItem()] } })
    await user.click(await screen.findByRole("button", { name: "S'acaba" }))

    expect(screen.getByText("A la llista")).toBeInTheDocument()
    await user.click(screen.getByRole("checkbox", { name: "Oli" }))
    expect(await screen.findByRole("button", { name: "S'acaba" })).toBeInTheDocument()
  })

  it("adds a habitual product", async () => {
    const { user } = await renderInKitchen(<ShoppingPage />)
    await user.type(screen.getByLabelText("Afegeix un producte habitual"), "Cafè{enter}")
    expect(await screen.findByText("Cafè")).toBeInTheDocument()
  })
})
