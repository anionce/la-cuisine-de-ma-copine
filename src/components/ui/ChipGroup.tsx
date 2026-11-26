type Option<T extends string> = {
  id: T
  label: string
}

type Props<T extends string> = {
  label: string
  options: readonly Option<T>[]
  value: T | null
  onChange: (value: T | null) => void
}

export const ChipGroup = <T extends string,>({ label, options, value, onChange }: Props<T>) => (
  <fieldset>
    <legend className="field-label">{label}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className="chip"
          aria-pressed={value === option.id}
          onClick={() => onChange(value === option.id ? null : option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  </fieldset>
)
