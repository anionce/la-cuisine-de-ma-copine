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

    expect(screen.getByText("A la llistetti")).toBeInTheDocument()
    await user.click(screen.getByRole("checkbox", { name: "Oli" }))
    expect(await screen.findByRole("button", { name: "S'acaba" })).toBeInTheDocument()
  })

  it("adds a habitual product", async () => {
    const { user } = await renderInKitchen(<ShoppingPage />)
    await user.type(screen.getByLabelText("Afegeix un producte habitual"), "Cafè{enter}")
    expect(await screen.findByText("Cafè")).toBeInTheDocument()
  })

  it("saves the exact Bonpreu product of a usual product and uses it on the list", async () => {
    const { user } = await renderInKitchen(<ShoppingPage />, { seed: { pantry: [makePantryItem({ name: "Brie" })] } })
    await user.click(await screen.findByRole("button", { name: "Enllaç de Bonpreu per a Brie" }))
    await user.type(screen.getByLabelText("Enllaç del producte de Brie a Bonpreu"), "compraonline.bonpreuesclat.cat/products/123")
    await user.click(screen.getByRole("button", { name: "Desa l'enllaç" }))

    const exact = "https://compraonline.bonpreuesclat.cat/products/123"
    expect(await screen.findByRole("link", { name: "Obre Brie a Bonpreu" })).toHaveAttribute("href", exact)
    await user.click(screen.getByRole("button", { name: "S'acaba" }))
    const links = await screen.findAllByRole("link", { name: "Obre Brie a Bonpreu" })
    expect(links).toHaveLength(2)
  })

  it("rejects a product link that is not a web address", async () => {
    const { user } = await renderInKitchen(<ShoppingPage />, { seed: { pantry: [makePantryItem({ name: "Brie" })] } })
    await user.click(await screen.findByRole("button", { name: "Enllaç de Bonpreu per a Brie" }))
    await user.type(screen.getByLabelText("Enllaç del producte de Brie a Bonpreu"), "formatge bo")
    await user.click(screen.getByRole("button", { name: "Desa l'enllaç" }))
    expect(screen.getByRole("alert")).toHaveTextContent("Això no sembla una adreça web")
  })
})
