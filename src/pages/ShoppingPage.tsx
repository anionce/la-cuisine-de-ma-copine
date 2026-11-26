import { PantryList } from "@/components/shopping/PantryList"
import { ShoppingList } from "@/components/shopping/ShoppingList"

export const ShoppingPage = () => (
  <div className="space-y-8">
    <h1 className="text-3xl">Compra</h1>
    <ShoppingList />
    <PantryList />
  </div>
)
