import { useEffect, useState } from "react"
import { onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut, type User } from "firebase/auth"
import { auth, googleProvider } from "@/lib/firebase"

const signIn = async () => {
  if (auth) await signInWithPopup(auth, googleProvider)
}

const signOut = async () => {
  if (auth) await firebaseSignOut(auth)
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(auth !== null)

  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      setLoading(false)
    })
  }, [])

  return { user, loading, signIn, signOut }
}
