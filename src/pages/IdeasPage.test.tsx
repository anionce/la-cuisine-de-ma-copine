import { screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { IdeasPage } from "@/pages/IdeasPage"
import { makeRecipe } from "@/test/factories"
import { renderInKitchen } from "@/test/render"

describe("IdeasPage", () => {
  it("suggests own recipes and house ideas from what is in the fridge", async () => {
    const { user } = await renderInKitchen(<IdeasPage />, { seed: { recipes: [makeRecipe()] } })
    expect(screen.getByText("Tria alguna cosa i Carmen et recomanarà receptes")).toBeInTheDocument()

    await user.type(screen.getByLabelText("Afegeix un ingredient que tens"), "patata{enter}")

    const own = screen.getByRole("heading", { name: "Del vostre receptari" }).parentElement as HTMLElement
    expect(within(own).getByRole("link", { name: /Truita de patates/ })).toHaveAttribute("href", "/receptes/recipe-1")
    expect(within(own).getByText(/Et falta:/).parentElement).toHaveTextContent("ous, ceba")
    expect(screen.getByRole("heading", { name: "Altres idees" })).toBeInTheDocument()
  })

  it("narrows ideas by time and main ingredient", async () => {
    const { user } = await renderInKitchen(<IdeasPage />)
    await user.click(screen.getByRole("button", { name: /Poc temps/ }))
    await user.click(screen.getByRole("button", { name: "Cigrons" }))
    expect(screen.getByRole("heading", { name: "Hummus" })).toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: "Llenties estofades" })).not.toBeInTheDocument()
  })

  it("accepts more than one main ingredient", async () => {
    const { user } = await renderInKitchen(<IdeasPage />)
    await user.click(screen.getByRole("button", { name: "Cigrons" }))
    await user.click(screen.getByRole("button", { name: "Llenties" }))
    expect(screen.getByRole("button", { name: "Cigrons" })).toHaveAttribute("aria-pressed", "true")
    expect(screen.getByRole("heading", { name: "Hummus" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Llenties estofades" })).toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: "Truita de patates" })).not.toBeInTheDocument()
  })

  it("splits comma separated ingredients and ignores unknown ones", async () => {
    const { user } = await renderInKitchen(<IdeasPage />, { seed: { recipes: [makeRecipe()] } })
    await user.type(screen.getByLabelText("Afegeix un ingredient que tens"), "xyzzy, plugh{enter}")
    expect(screen.getByRole("button", { name: "Treu xyzzy" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Treu plugh" })).toBeInTheDocument()
    expect(screen.getByText("Cap recepta encaixa amb el que has triat.")).toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: "Altres idees" })).not.toBeInTheDocument()
  })

  it("suggests ingredients while typing and adds the chosen one", async () => {
    const { user } = await renderInKitchen(<IdeasPage />, { seed: { recipes: [makeRecipe({ ingredients: ["sípia", "ceba"] })] } })
    await user.type(screen.getByLabelText("Afegeix un ingredient que tens"), "ceba, sip")
    await user.click(within(screen.getByRole("list", { name: "Suggeriments" })).getByRole("button", { name: "+ sípia" }))
    expect(screen.getByRole("button", { name: "Treu sípia" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Treu ceba" })).toBeInTheDocument()
    expect(screen.getByLabelText("Afegeix un ingredient que tens")).toHaveValue("")
  })

  it("links house ideas to their own page", async () => {
    const { user } = await renderInKitchen(<IdeasPage />)
    await user.click(screen.getByRole("button", { name: "Cigrons" }))
    expect(screen.getByRole("link", { name: /Hummus/ })).toHaveAttribute("href", "/idees/hummus")
  })

  it("lets you remove an ingredient", async () => {
    const { user } = await renderInKitchen(<IdeasPage />)
    await user.type(screen.getByLabelText("Afegeix un ingredient que tens"), "ceba{enter}")
    await user.click(screen.getByRole("button", { name: "Treu ceba" }))
    expect(screen.getByText("Tria alguna cosa i Carmen et recomanarà receptes")).toBeInTheDocument()
  })
})
