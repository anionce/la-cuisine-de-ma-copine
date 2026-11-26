import type { ReactElement } from "react"
import { render } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { KitchenProvider } from "@/components/auth/KitchenProvider"
import { createLocalRepository } from "@/lib/localRepository"
import type { Collections } from "@/lib/repository"

type Seed = { [K in keyof Collections]?: Collections[K][] }

type Options = {
  canEdit?: boolean
  seed?: Seed
  path?: string
  route?: string
}

export const renderInKitchen = async (ui: ReactElement, { canEdit = true, seed = {}, path = "/", route = "*" }: Options = {}) => {
  const repository = createLocalRepository()
  for (const [name, items] of Object.entries(seed) as [keyof Collections, Collections[keyof Collections][]][]) {
    await Promise.all(items.map((item) => repository.save(name, item)))
  }
  const kitchen = { repository, authorName: "Cuinera", inviteCode: null, signOut: null, canEdit, switchKitchen: null }
  const view = render(
    <MemoryRouter initialEntries={[path]}>
      <KitchenProvider value={kitchen}>
        <Routes>
          <Route path={route} element={ui} />
          {route !== "*" && <Route path="*" element={<p>Fora de la pàgina</p>} />}
        </Routes>
      </KitchenProvider>
    </MemoryRouter>,
  )
  return { user: userEvent.setup(), repository, ...view }
}
