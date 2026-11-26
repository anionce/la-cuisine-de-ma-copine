import { collection, deleteDoc, doc, getDoc, onSnapshot, setDoc, type Firestore } from "firebase/firestore"
import type { CollectionName, Collections, KitchenRepository } from "@/lib/repository"

export const createFirestoreRepository = (db: Firestore, kitchenId: string): KitchenRepository => {
  const collectionRef = (name: CollectionName) => collection(db, "kitchens", kitchenId, name)

  return {
    subscribe: (name, onChange, onError) =>
      onSnapshot(
        collectionRef(name),
        (snapshot) => onChange(snapshot.docs.map((entry) => ({ ...entry.data(), id: entry.id }) as Collections[typeof name])),
        onError,
      ),
    get: async (name, id) => {
      const snapshot = await getDoc(doc(collectionRef(name), id))
      return snapshot.exists() ? ({ ...snapshot.data(), id: snapshot.id } as Collections[typeof name]) : null
    },
    save: (name, item) => setDoc(doc(collectionRef(name), item.id), item),
    remove: (name, id) => deleteDoc(doc(collectionRef(name), id)),
  }
}
