type Props = {
  className?: string
  color?: string
  flipped?: boolean
}

export const Bird = ({ className, color = "var(--color-granate)", flipped = false }: Props) => (
  <svg
    viewBox="0 0 64 48"
    className={className}
    aria-hidden="true"
    style={flipped ? { transform: "scaleX(-1)" } : undefined}
  >
    <path d="M10 26 L1 17 L15 21 Z" fill={color} />
    <ellipse cx="28" cy="28" rx="18" ry="13" fill={color} />
    <circle cx="44" cy="18" r="9" fill={color} />
    <path d="M17 25 Q27 16 36 27 Q27 35 17 25 Z" fill="var(--color-paper)" opacity="0.3" />
    <path d="M52 16 L60 19 L52 22 Z" fill="var(--color-mustard)" />
    <circle cx="46" cy="16" r="1.8" fill="var(--color-paper)" />
    <circle cx="42" cy="22" r="2.4" fill="var(--color-mustard)" opacity="0.45" />
    <path d="M25 40 L24 46 M32 40 L33 46" stroke="var(--color-mustard)" strokeWidth="2" strokeLinecap="round" />
  </svg>
)
