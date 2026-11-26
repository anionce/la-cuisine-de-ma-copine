const STORAGE_KEY = "lcmc:admin-kitchen"

export const readRememberedKitchen = () => {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

export const rememberKitchen = (kitchenId: string | null) => {
  try {
    if (kitchenId) localStorage.setItem(STORAGE_KEY, kitchenId)
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    return
  }
}
