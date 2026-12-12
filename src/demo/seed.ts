import { createLocalRepository } from "@/lib/localRepository"
import type { PantryItem, Recipe, ShoppingItem } from "@/lib/types"

const HOUR_MS = 3_600_000
const SEEDED_KEY = "lcmc:demo-seeded"

type SampleRecipe = Pick<Recipe, "title" | "ingredients" | "mainIngredients" | "minutes" | "body" | "favorite">

const RECIPES: SampleRecipe[] = [
  {
    title: "Fideus a la cassola",
    ingredients: ["fideus", "costella de porc", "salsitxa", "ceba", "tomàquet", "pebrot"],
    mainIngredients: ["pasta"],
    minutes: 50,
    body: "Daurar la carn i reservar-la. Fer el sofregit amb la ceba, el pebrot i el tomàquet, tornar-hi la carn, cobrir amb brou i coure els fideus fins que quedin melosos.",
    favorite: true,
  },
  {
    title: "Saltat de cigrons amb verdures",
    ingredients: ["cigrons", "carbassó", "pastanaga", "ceba", "pebre vermell"],
    mainIngredients: ["chickpeas", "vegetables"],
    minutes: 25,
    body: "Saltar les verdures tallades petites, afegir els cigrons escorreguts i acabar amb pebre vermell i un raig d'oli.",
    favorite: false,
  },
  {
    title: "Pollastre amb mel i mostassa",
    ingredients: ["pollastre", "mel", "mostassa", "llimona", "patates"],
    mainIngredients: ["chicken"],
    minutes: 60,
    body: "Barrejar la mel, la mostassa i la llimona, pintar el pollastre i coure'l al forn amb les patates a 200 °C.",
    favorite: true,
  },
  {
    title: "Arròs amb verdures",
    ingredients: ["arròs", "carxofes", "mongeta tendra", "tomàquet", "all"],
    mainIngredients: ["rice", "vegetables"],
    minutes: 40,
    body: "Sofregir les verdures, afegir-hi l'arròs i el brou calent i coure'l 18 minuts sense remenar.",
    favorite: false,
  },
]

const PANTRY: PantryItem[] = [
  { id: "demo-pantry-oil", name: "Oli d'oliva", runningLow: false },
  { id: "demo-pantry-rice", name: "Arròs", runningLow: false },
  { id: "demo-pantry-coffee", name: "Cafè", runningLow: true },
  { id: "demo-pantry-eggs", name: "Ous", runningLow: false },
  { id: "demo-pantry-milk", name: "Llet", runningLow: true },
]

const SHOPPING: Pick<ShoppingItem, "name" | "pantryId" | "done">[] = [
  { name: "Cafè", pantryId: "demo-pantry-coffee", done: false },
  { name: "Llet", pantryId: "demo-pantry-milk", done: false },
  { name: "Carbassó", pantryId: null, done: false },
  { name: "Pa de pagès", pantryId: null, done: true },
]

export const seedDemoKitchen = async (storage: Storage = localStorage, now = Date.now()) => {
  if (storage.getItem(SEEDED_KEY)) return
  const repository = createLocalRepository(storage)

  const recipes = RECIPES.map((recipe, index) =>
    repository.save("recipes", {
      ...recipe,
      id: `demo-recipe-${index + 1}`,
      photo: null,
      hasVoiceNote: false,
      sourceUrl: null,
      authorName: "",
      createdAt: now - index * HOUR_MS,
    }),
  )
  const pantry = PANTRY.map((item) => repository.save("pantry", item))
  const shopping = SHOPPING.map((item, index) =>
    repository.save("shopping", { ...item, id: `demo-shopping-${index + 1}`, createdAt: now + index }),
  )
  await Promise.all([...recipes, ...pantry, ...shopping])
  storage.setItem(SEEDED_KEY, "true")
}
