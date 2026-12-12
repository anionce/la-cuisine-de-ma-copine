import { useEffect } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"
import { BookHeart, Brain, ShoppingBasket, type LucideIcon } from "lucide-react"
import { Bird } from "@/components/decor/Bird"
import { InviteMenu } from "@/components/layout/InviteMenu"
import { useKitchen } from "@/hooks/useKitchen"
import { useKitchenStore } from "@/store/useKitchenStore"

type Section = { to: string; label: string; icon: LucideIcon }

const IS_DEMO = import.meta.env.MODE === "demo"

const SECTIONS: Section[] = [
  { to: "/compra", label: "Compra", icon: ShoppingBasket },
  { to: "/", label: "Receptes", icon: BookHeart },
  { to: "/idees", label: "Idees", icon: Brain },
]

const NETLIFY_BADGE_CLEARANCE = "pb-[calc(max(env(safe-area-inset-bottom),0.75rem)+3.25rem)]"

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 text-xs font-bold transition ${
    isActive ? "bg-cream text-granate" : "text-muted hover:text-granate"
  }`

export const AppLayout = () => {
  const error = useKitchenStore((state) => state.error)
  const { canEdit } = useKitchen()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="mx-auto min-h-dvh max-w-2xl pb-44">
      <header className="flex items-center justify-between px-4 pb-2 pt-5">
        <Link to="/" className="flex items-center gap-2">
          <Bird className="w-10" />
          <span className="font-display text-xl leading-tight text-granate">
            La cuisine <span className="text-muted">de ma copine</span>
          </span>
        </Link>
        <InviteMenu />
      </header>
      {IS_DEMO && (
        <p className="mx-4 mb-2 rounded-2xl bg-paper px-4 py-2 text-center text-sm font-semibold text-sage">
          Demo amb receptes d'exemple: els canvis només es guarden en aquest navegador
        </p>
      )}
      {!canEdit && (
        <p className="mx-4 mb-2 rounded-2xl bg-paper px-4 py-2 text-center text-sm font-semibold text-sage">
          Mode lectura: estàs mirant aquesta cuina com a administradora
        </p>
      )}
      {error && (
        <p role="alert" className="mx-4 rounded-2xl bg-paper px-4 py-2 text-sm text-granate">
          {error}
        </p>
      )}
      <main className="px-4 pt-2">
        <Outlet />
      </main>
      <nav
        aria-label="Seccions"
        className={`fixed inset-x-0 bottom-0 z-10 border-t border-line bg-paper/95 px-4 pt-2 backdrop-blur ${NETLIFY_BADGE_CLEARANCE}`}
      >
        <div className="mx-auto flex max-w-2xl gap-2">
          {SECTIONS.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/"} className={navLinkClass}>
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
