import { useCallback, useMemo, useState, type ReactNode } from "react"
import type { User } from "firebase/auth"
import type { Firestore } from "firebase/firestore"
import { AdminKitchenPicker } from "@/components/auth/AdminKitchenPicker"
import { KitchenProvider } from "@/components/auth/KitchenProvider"
import { KitchenSetup } from "@/components/auth/KitchenSetup"
import { SignInScreen } from "@/components/auth/SignInScreen"
import { FullScreenMessage } from "@/components/ui/FullScreenMessage"
import { useAuth } from "@/hooks/useAuth"
import type { KitchenContextValue } from "@/hooks/useKitchen"
import { useUserKitchen } from "@/hooks/useUserKitchen"
import { firestore } from "@/lib/firebase"
import { createFirestoreRepository } from "@/lib/firestoreRepository"
import { resolveKitchenView } from "@/lib/kitchenView"
import { createLocalRepository } from "@/lib/localRepository"
import { readRememberedKitchen, rememberKitchen } from "@/lib/rememberedKitchen"

type Props = {
  children: ReactNode
}

const localKitchen: KitchenContextValue = {
  repository: createLocalRepository(),
  authorName: "",
  inviteCode: null,
  signOut: null,
  canEdit: true,
  switchKitchen: null,
}

const firstName = (user: User) => user.displayName?.split(" ")[0] ?? ""

const Loading = () => (
  <FullScreenMessage>
    <p className="text-muted">Escalfant els fogons…</p>
  </FullScreenMessage>
)

type UserKitchenProps = Props & {
  db: Firestore
  user: User
  signOut: () => Promise<void>
}

const UserKitchen = ({ db, user, signOut, children }: UserKitchenProps) => {
  const { kitchenId, isAdmin, loading, error, create, join } = useUserKitchen(db, user.uid)
  const [adminChoice, setAdminChoice] = useState(readRememberedKitchen)
  const [picking, setPicking] = useState(false)
  const view = resolveKitchenView({ ownKitchenId: kitchenId, isAdmin, adminChoice, picking })
  const viewedKitchenId = view.kind === "kitchen" ? view.kitchenId : null
  const canEdit = view.kind === "kitchen" && view.canEdit

  const pickKitchen = useCallback((id: string) => {
    const choice = id === kitchenId ? null : id
    rememberKitchen(choice)
    setAdminChoice(choice)
    setPicking(false)
  }, [kitchenId])

  const kitchen = useMemo<KitchenContextValue | null>(() => {
    if (!viewedKitchenId) return null
    return {
      repository: createFirestoreRepository(db, viewedKitchenId),
      authorName: firstName(user),
      inviteCode: viewedKitchenId,
      signOut,
      canEdit,
      switchKitchen: isAdmin ? () => setPicking(true) : null,
    }
  }, [db, viewedKitchenId, canEdit, isAdmin, user, signOut])

  if (kitchen) return <KitchenProvider value={kitchen}>{children}</KitchenProvider>
  if (loading && !error) return <Loading />
  if (view.kind === "picker") {
    return <AdminKitchenPicker db={db} ownKitchenId={kitchenId} onPick={pickKitchen} onSignOut={signOut} />
  }
  return <KitchenSetup busy={loading} error={error} onCreate={create} onJoin={join} onSignOut={signOut} />
}

const FirebaseGate = ({ db, children }: Props & { db: Firestore }) => {
  const { user, loading, signIn, signOut } = useAuth()
  if (loading) return <Loading />
  if (!user) return <SignInScreen onSignIn={signIn} />
  return (
    <UserKitchen key={user.uid} db={db} user={user} signOut={signOut}>
      {children}
    </UserKitchen>
  )
}

export const AuthGate = ({ children }: Props) =>
  firestore ? (
    <FirebaseGate db={firestore}>{children}</FirebaseGate>
  ) : (
    <KitchenProvider value={localKitchen}>{children}</KitchenProvider>
  )
