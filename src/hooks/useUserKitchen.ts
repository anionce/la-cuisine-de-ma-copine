import { useEffect, useState } from "react"
import type { Firestore } from "firebase/firestore"
import { createKitchen, joinKitchen, readIsAdmin, readUserKitchenId } from "@/lib/kitchen"

const KITCHEN_NOT_FOUND = "No hem trobat cap cuina amb aquest codi. Revisa'l i torna-ho a provar."
const KITCHEN_FAILED = "Alguna cosa ha fallat. Torna-ho a provar d'aquí una estona."

export const useUserKitchen = (db: Firestore, uid: string) => {
  const [kitchenId, setKitchenId] = useState<string | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    const adminCheck = readIsAdmin(db, uid).catch(() => false)
    Promise.all([readUserKitchenId(db, uid), adminCheck])
      .then(([id, admin]) => {
        if (!active) return
        setKitchenId(id)
        setIsAdmin(admin)
      })
      .catch(() => active && setError(KITCHEN_FAILED))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [db, uid])

  const run = async (task: () => Promise<string | null>) => {
    setError(null)
    setLoading(true)
    try {
      const id = await task()
      if (id) setKitchenId(id)
      else setError(KITCHEN_NOT_FOUND)
    } catch {
      setError(KITCHEN_FAILED)
    } finally {
      setLoading(false)
    }
  }

  return {
    kitchenId,
    isAdmin,
    loading,
    error,
    create: () => run(() => createKitchen(db, uid)),
    join: (code: string) => run(() => joinKitchen(db, uid, code)),
  }
}
