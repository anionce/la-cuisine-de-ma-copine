import type { ReactNode } from "react"
import { Bird } from "@/components/decor/Bird"

type Props = {
  children: ReactNode
}

export const FullScreenMessage = ({ children }: Props) => (
  <main className="mx-auto flex min-h-dvh max-w-sm flex-col items-center justify-center gap-6 px-6 text-center">
    <div className="flex items-end gap-1">
      <Bird className="w-14" />
      <Bird className="w-10" color="var(--color-sage)" flipped />
    </div>
    {children}
  </main>
)
