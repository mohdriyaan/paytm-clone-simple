import { Link } from "react-router-dom"

export function BottomWarning({ label, buttonText, to }) {
  return (
    <div className="flex justify-center gap-1 pt-4 pb-1 text-sm text-ink-900/55">
      <span>{label}</span>
      <Link className="font-semibold text-brand-700 underline-offset-2 hover:underline" to={to}>
        {buttonText}
      </Link>
    </div>
  )
}
