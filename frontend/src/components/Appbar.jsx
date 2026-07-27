import { useNavigate } from "react-router-dom"

export const Appbar = ({ user }) => {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem("token")
    navigate("/signin")
  }

  const initial = user?.firstName ? user.firstName[0].toUpperCase() : "?"

  return (
    <div className="flex h-16 items-center justify-between border-b border-ink-900/10 bg-white px-4 sm:px-8">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 font-serif text-sm font-semibold text-ink-950">
          ₹
        </div>
        <span className="font-serif text-lg text-ink-900">PayTM</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-ink-900/60 capitalize sm:inline">
          {user ? `Hi, ${user.firstName}` : "Hello"}
        </span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
          {initial}
        </div>
        <button onClick={handleLogout} className="text-sm font-medium text-ink-900/50 transition hover:text-brick-600">
          Log out
        </button>
      </div>
    </div>
  )
}
