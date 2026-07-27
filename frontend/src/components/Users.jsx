import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { BASE_URL } from "../config"

export const Users = () => {
  const [users, setUsers] = useState([])
  const [filter, setFilter] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const handle = setTimeout(() => {
      setLoading(true)
      axios
        .get(`${BASE_URL}/user/bulk?filter=${filter}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        })
        .then((res) => setUsers(res.data.users))
        .catch(() => setUsers([]))
        .finally(() => setLoading(false))
    }, 300)

    return () => clearTimeout(handle)
  }, [filter])

  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="font-serif text-xl text-ink-900">People</h2>
        <span className="text-xs text-ink-900/40">{users.length} found</span>
      </div>
      <input
        onChange={(e) => setFilter(e.target.value)}
        type="text"
        placeholder="Search by name..."
        className="mb-3 w-full rounded-lg border border-ink-900/15 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
      />
      <div className="divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
        {loading ? (
          <div className="px-4 py-6 text-center text-sm text-ink-900/40">Loading...</div>
        ) : users.length === 0 ? (
          <div className="px-4 py-6 text-center text-sm text-ink-900/40">No users found</div>
        ) : (
          users.map((user) => <UserRow key={user._id} user={user} />)
        )}
      </div>
    </div>
  )
}

function UserRow({ user }) {
  const navigate = useNavigate()
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
          {user.firstName?.[0]?.toUpperCase()}
        </div>
        <span className="text-sm font-medium text-ink-900 capitalize">
          {user.firstName} {user.lastName}
        </span>
      </div>
      <button
        onClick={() => navigate(`/send?id=${user._id}&name=${user.firstName}`)}
        className="rounded-lg border border-ink-900/15 px-3.5 py-1.5 text-sm font-semibold text-brand-700 transition hover:border-brand-600 hover:bg-brand-600/5"
      >
        Send
      </button>
    </div>
  )
}
