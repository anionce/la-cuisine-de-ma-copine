import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AuthGate } from "@/components/auth/AuthGate"
import { AppLayout } from "@/components/layout/AppLayout"
import { HouseIdeaPage } from "@/pages/HouseIdeaPage"
import { IdeasPage } from "@/pages/IdeasPage"
import { RecipeEditorPage } from "@/pages/RecipeEditorPage"
import { RecipePage } from "@/pages/RecipePage"
import { RecipesPage } from "@/pages/RecipesPage"
import { ShoppingPage } from "@/pages/ShoppingPage"

export const App = () => (
  <BrowserRouter>
    <AuthGate>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<RecipesPage />} />
          <Route path="receptes/nova" element={<RecipeEditorPage />} />
          <Route path="receptes/:id" element={<RecipePage />} />
          <Route path="receptes/:id/edita" element={<RecipeEditorPage />} />
          <Route path="idees" element={<IdeasPage />} />
          <Route path="idees/:id" element={<HouseIdeaPage />} />
          <Route path="compra" element={<ShoppingPage />} />
          <Route path="*" element={<RecipesPage />} />
        </Route>
      </Routes>
    </AuthGate>
  </BrowserRouter>
)
