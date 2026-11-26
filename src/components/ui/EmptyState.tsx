import type { ReactNode } from "react"
import { Bird } from "@/components/decor/Bird"

type Props = {
  title: string
  children?: ReactNode
}

export const EmptyState = ({ title, children }: Props) => (
  <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
    <Bird className="w-16" color="var(--color-sage)" />
    <p className="font-display text-lg text-granate">{title}</p>
    {children && <div className="text-sm text-muted">{children}</div>}
  </div>
)
