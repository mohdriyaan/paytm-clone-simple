import { useState } from "react"
import axios from "axios"
import { useNavigate, useSearchParams } from "react-router-dom"
import { BASE_URL } from "../config"

export const SendMoney = () => {
  const [searchParams] = useSearchParams()
  const id = searchParams.get("id")
  const name = searchParams.get("name") || ""
  const [amount, setAmount] = useState("")
  const [error, setError] = useState("")
  const [status, setStatus] = useState("idle") // idle | loading | success
  const navigate = useNavigate()

  async function handleTransfer() {
    setError("")
    const numericAmount = Number(amount)

    if (!amount || numericAmount <= 0) {
      setError("Enter an amount greater than 0")
      return
    }

    setStatus("loading")
    try {
      await axios.post(
        `${BASE_URL}/account/transfer`,
        { to: id, amount: numericAmount },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      )
      setStatus("success")
      setTimeout(() => navigate("/dashboard"), 1200)
    } catch (err) {
      setStatus("idle")
      setError(err.response?.data?.message || "Transfer failed. Please try again.")
    }
  }

  if (!id) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper-100 px-4">
        <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl shadow-ink-900/10">
          <p className="font-serif text-xl text-ink-900">Invalid transfer link</p>
          <p className="mt-2 text-sm text-ink-900/55">Go back to the dashboard and pick someone to pay.</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-4 w-full rounded-lg bg-ink-900 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Back to dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper-100 px-4 py-12">
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl shadow-ink-900/10">
        <div className="bg-ink-900 px-6 py-5 text-center">
          <p className="text-xs tracking-widest text-white/50 uppercase">Transfer receipt</p>
          <h2 className="mt-1 font-serif text-2xl text-white">Send money</h2>
        </div>

        <div className="px-6 pt-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 font-serif text-xl text-white">
              {name ? name[0].toUpperCase() : "?"}
            </div>
            <div>
              <p className="text-xs tracking-wide text-ink-900/40 uppercase">Paying</p>
              <p className="font-semibold text-ink-900 capitalize">{name || "Unknown user"}</p>
            </div>
          </div>
        </div>

        {/* Perforated tear line */}
        <div className="relative my-6">
          <div className="border-t-2 border-dashed border-ink-900/15" />
          <span className="absolute top-1/2 -left-3 h-6 w-6 -translate-y-1/2 rounded-full bg-paper-100" />
          <span className="absolute top-1/2 -right-3 h-6 w-6 -translate-y-1/2 rounded-full bg-paper-100" />
        </div>

        <div className="px-6 pb-6">
          <label htmlFor="amount" className="mb-1.5 block text-xs font-semibold tracking-wide text-ink-900/50 uppercase">
            Amount
          </label>
          <div className="mb-2 flex items-center rounded-lg border border-ink-900/15 transition focus-within:border-brand-600 focus-within:ring-2 focus-within:ring-brand-600/20">
            <span className="pl-3.5 font-mono text-ink-900/40">₹</span>
            <input
              id="amount"
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-transparent py-2.5 pr-3.5 pl-1.5 font-mono text-lg tabular-nums text-ink-900 outline-none"
            />
          </div>
          {error && <p className="mb-3 text-sm text-brick-600">{error}</p>}

          <button
            onClick={handleTransfer}
            disabled={status === "loading" || status === "success"}
            className="mt-2 w-full rounded-lg bg-amber-500 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" ? "Sending..." : status === "success" ? "Sent ✓" : "Send money"}
          </button>
        </div>
      </div>
    </div>
  )
}
