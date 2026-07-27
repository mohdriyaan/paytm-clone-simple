import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { BottomWarning } from "../components/BottomWarning"
import { Button } from "../components/Button"
import { Heading } from "../components/Heading"
import { InputBox } from "../components/InputBox"
import { SubHeading } from "../components/SubHeading"
import { BASE_URL } from "../config"

export const Signin = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (localStorage.getItem("token")) navigate("/dashboard")
  }, [navigate])

  async function handleSignin() {
    setError("")
    setLoading(true)
    try {
      const response = await axios.post(`${BASE_URL}/user/signin`, { email, password })
      localStorage.setItem("token", response.data.token)
      navigate("/dashboard")
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSignin()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-900 px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-500 font-serif text-lg font-semibold text-ink-950">
            ₹
          </div>
        </div>
        <div className="rounded-2xl bg-white px-6 py-8 shadow-2xl shadow-black/30">
          <Heading label="Sign in" />
          <SubHeading label="Enter your credentials to access your account" />
          <InputBox
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@gmail.com"
            label="Email"
            type="email"
            value={email}
          />
          <div onKeyDown={handleKeyDown}>
            <InputBox
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              label="Password"
              type="password"
              value={password}
            />
          </div>
          {error && <p className="mb-3 text-sm text-brick-600">{error}</p>}
          <div className="pt-2">
            <Button onClick={handleSignin} label={loading ? "Signing in..." : "Sign in"} disabled={loading} />
          </div>
          <BottomWarning label="Don't have an account?" buttonText="Sign up" to="/signup" />
        </div>
      </div>
    </div>
  )
}
