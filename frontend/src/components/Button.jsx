export function Button({ label, onClick, disabled, variant = "primary" }) {
  const base =
    "w-full rounded-lg px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2"
  const variants = {
    primary: "bg-ink-900 text-white hover:bg-brand-700 focus:ring-brand-600/40",
    accent: "bg-amber-500 text-ink-950 hover:bg-amber-600 focus:ring-amber-500/40",
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]}`}>
      {label}
    </button>
  )
}
