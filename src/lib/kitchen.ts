import { arrayUnion, collection, doc, getDoc, getDocs, setDoc, updateDoc, type Firestore } from "firebase/firestore"

const KITCHEN_CODE_LENGTH = 20
const KITCHEN_CODE_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789"

const randomBytes = (length: number) => crypto.getRandomValues(new Uint8Array(length))

export const generateKitchenCode = (random: (length: number) => Uint8Array = randomBytes) =>
  Array.from(random(KITCHEN_CODE_LENGTH), (byte) => KITCHEN_CODE_ALPHABET[byte % KITCHEN_CODE_ALPHABET.length]).join("")

export const normalizeKitchenCode = (code: string) => code.replace(/\s/g, "").toLowerCase()

const userRef = (db: Firestore, uid: string) => doc(db, "users", uid)

export const readUserKitchenId = async (db: Firestore, uid: string) => {
  const snapshot = await getDoc(userRef(db, uid))
  const kitchenId: unknown = snapshot.data()?.kitchenId
  return typeof kitchenId === "string" ? kitchenId : null
}

export const createKitchen = async (db: Firestore, uid: string) => {
  const kitchenId = generateKitchenCode()
  await setDoc(doc(db, "kitchens", kitchenId), { members: [uid], createdAt: Date.now() })
  await setDoc(userRef(db, uid), { kitchenId })
  return kitchenId
}

export const joinKitchen = async (db: Firestore, uid: string, code: string) => {
  const kitchenId = normalizeKitchenCode(code)
  if (!kitchenId) return null
  const kitchenRef = doc(db, "kitchens", kitchenId)
  const snapshot = await getDoc(kitchenRef)
  if (!snapshot.exists()) return null
  const members: unknown = snapshot.data().members
  if (!Array.isArray(members) || !members.includes(uid)) {
    await updateDoc(kitchenRef, { members: arrayUnion(uid) })
  }
  await setDoc(userRef(db, uid), { kitchenId })
  return kitchenId
}

export type KitchenSummary = {
  id: string
  memberCount: number
  createdAt: number
}

export const toKitchenSummary = (id: string, data: Record<string, unknown>): KitchenSummary => ({
  id,
  memberCount: Array.isArray(data.members) ? data.members.length : 0,
  createdAt: typeof data.createdAt === "number" ? data.createdAt : 0,
})

export const readIsAdmin = async (db: Firestore, uid: string) => (await getDoc(doc(db, "admins", uid))).exists()

export const listKitchens = async (db: Firestore) => {
  const snapshot = await getDocs(collection(db, "kitchens"))
  return snapshot.docs
    .map((entry) => toKitchenSummary(entry.id, entry.data()))
    .toSorted((a, b) => b.createdAt - a.createdAt)
}
