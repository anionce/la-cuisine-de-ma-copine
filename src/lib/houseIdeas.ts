import { normalizeText } from "@/lib/text"
import type { Recipe } from "@/lib/types"

export type HouseIdea = Pick<Recipe, "id" | "title" | "ingredients" | "mainIngredients" | "minutes">

export const HOUSE_IDEAS: HouseIdea[] = [
  { id: "spaghetti-tomato", title: "Espaguetis amb tomàquet i alfàbrega", ingredients: ["espaguetis", "tomàquet", "all", "alfàbrega", "oli"], mainIngredients: ["pasta"], minutes: 20 },
  { id: "zucchini-pasta", title: "Pasta amb carbassó i formatge", ingredients: ["pasta", "carbassó", "all", "formatge"], mainIngredients: ["pasta"], minutes: 20 },
  { id: "baked-macaroni", title: "Macarrons gratinats", ingredients: ["macarrons", "carn picada", "tomàquet", "ceba", "formatge ratllat"], mainIngredients: ["pasta"], minutes: 45 },
  { id: "cuban-rice", title: "Arròs a la cubana", ingredients: ["arròs", "ou", "tomàquet", "plàtan"], mainIngredients: ["rice", "eggs"], minutes: 25 },
  { id: "fried-rice", title: "Arròs saltat amb verdures", ingredients: ["arròs", "pastanaga", "pèsols", "ou", "salsa de soja"], mainIngredients: ["rice"], minutes: 20 },
  { id: "mushroom-risotto", title: "Risotto de bolets", ingredients: ["arròs", "bolets", "ceba", "brou", "formatge"], mainIngredients: ["rice"], minutes: 40 },
  { id: "lentil-stew", title: "Llenties estofades", ingredients: ["llenties", "pastanaga", "ceba", "patata", "pebre vermell"], mainIngredients: ["lentils", "potato"], minutes: 50 },
  { id: "lentil-salad", title: "Amanida de llenties", ingredients: ["llenties", "tomàquet", "ceba", "pebrot", "oli"], mainIngredients: ["lentils"], minutes: 15 },
  { id: "lentil-burgers", title: "Hamburgueses de llenties", ingredients: ["llenties", "ceba", "pa ratllat", "ou", "comí"], mainIngredients: ["lentils"], minutes: 30 },
  { id: "hummus", title: "Hummus", ingredients: ["cigrons", "tahina", "llimona", "all"], mainIngredients: ["chickpeas"], minutes: 10 },
  { id: "chickpeas-spinach", title: "Cigrons amb espinacs", ingredients: ["cigrons", "espinacs", "all", "pebre vermell"], mainIngredients: ["chickpeas"], minutes: 20 },
  { id: "chickpea-curry", title: "Curri de cigrons", ingredients: ["cigrons", "llet de coco", "ceba", "tomàquet", "curri"], mainIngredients: ["chickpeas"], minutes: 30 },
  { id: "beans-sausage", title: "Mongetes amb botifarra", ingredients: ["mongetes", "botifarra", "all", "julivert"], mainIngredients: ["beans"], minutes: 20 },
  { id: "bean-salad", title: "Amanida de mongetes", ingredients: ["mongetes", "tonyina", "ceba", "tomàquet"], mainIngredients: ["beans"], minutes: 10 },
  { id: "potato-omelette", title: "Truita de patates", ingredients: ["patata", "ou", "ceba", "oli"], mainIngredients: ["potato", "eggs"], minutes: 35 },
  { id: "roast-potatoes", title: "Patates al forn amb romaní", ingredients: ["patata", "romaní", "all", "oli"], mainIngredients: ["potato"], minutes: 45 },
  { id: "leek-cream", title: "Crema de porro i patata", ingredients: ["patata", "porro", "ceba", "brou"], mainIngredients: ["potato", "vegetables"], minutes: 35 },
  { id: "fried-eggs", title: "Ous estrellats amb pernil", ingredients: ["ou", "patata", "pernil"], mainIngredients: ["eggs", "potato"], minutes: 20 },
  { id: "zucchini-omelette", title: "Truita de carbassó", ingredients: ["ou", "carbassó", "ceba"], mainIngredients: ["eggs"], minutes: 15 },
  { id: "shakshuka", title: "Shakshuka", ingredients: ["ou", "tomàquet", "pebrot", "ceba", "comí"], mainIngredients: ["eggs"], minutes: 25 },
  { id: "chicken-curry", title: "Pollastre al curri", ingredients: ["pollastre", "llet de coco", "curri", "ceba"], mainIngredients: ["chicken"], minutes: 30 },
  { id: "lemon-chicken", title: "Pollastre a la planxa amb llimona", ingredients: ["pollastre", "llimona", "all", "julivert"], mainIngredients: ["chicken"], minutes: 15 },
  { id: "roast-chicken", title: "Pollastre rostit amb patates", ingredients: ["pollastre", "patata", "ceba", "vi blanc"], mainIngredients: ["chicken", "potato"], minutes: 75 },
  { id: "baked-salmon", title: "Salmó al forn amb verdures", ingredients: ["salmó", "carbassó", "pastanaga", "llimona"], mainIngredients: ["fish", "vegetables"], minutes: 25 },
  { id: "garlic-hake", title: "Lluç amb all i julivert", ingredients: ["lluç", "all", "julivert", "oli"], mainIngredients: ["fish"], minutes: 20 },
  { id: "escalivada", title: "Escalivada", ingredients: ["albergínia", "pebrot", "ceba", "oli"], mainIngredients: ["vegetables"], minutes: 60 },
  { id: "pumpkin-cream", title: "Crema de carbassa", ingredients: ["carbassa", "ceba", "pastanaga", "brou"], mainIngredients: ["vegetables"], minutes: 35 },
  { id: "stir-fry", title: "Verdures saltejades", ingredients: ["bròquil", "pastanaga", "carbassó", "salsa de soja"], mainIngredients: ["vegetables"], minutes: 15 },
]

export const houseIdeasNotIn = (recipes: Pick<Recipe, "title">[]) => {
  const ownTitles = new Set(recipes.map((recipe) => normalizeText(recipe.title)))
  return HOUSE_IDEAS.filter((idea) => !ownTitles.has(normalizeText(idea.title)))
}
