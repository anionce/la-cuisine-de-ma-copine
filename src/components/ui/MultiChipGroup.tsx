import { toggleInList } from "@/lib/list"

type Option<T extends string> = {
  id: T
  label: string
}

type Props<T extends string> = {
  label: string
  hint?: string
  options: readonly Option<T>[]
  value: readonly T[]
  onChange: (value: T[]) => void
}

export const MultiChipGroup = <T extends string,>({ label, hint, options, value, onChange }: Props<T>) => (
  <fieldset>
    <legend className="field-label">{label}</legend>
    {hint && <p className="-mt-1 mb-2 text-xs text-muted">{hint}</p>}
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className="chip"
          aria-pressed={value.includes(option.id)}
          onClick={() => onChange(toggleInList(value, option.id))}
        >
          {option.label}
        </button>
      ))}
    </div>
  </fieldset>
)
