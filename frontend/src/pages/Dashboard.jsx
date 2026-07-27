import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Appbar } from "../components/Appbar"
import { Balance } from "../components/Balance"
import { Users } from "../components/Users"
import { BASE_URL } from "../config"

export const Dashboard = () => {
  const navigate = useNavigate()
  const [balance, setBalance] = useState(null)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      navigate("/signin")
      return
    }
    const headers = { Authorization: `Bearer ${token}` }

    axios
      .get(`${BASE_URL}/account/balance`, { headers })
      .then((res) => setBalance(res.data.balance))
      .catch(() => navigate("/signin"))

    axios
      .get(`${BASE_URL}/user/me`, { headers })
      .then((res) => setUser(res.data.user))
      .catch(() => {})
  }, [navigate])

  return (
    <div className="min-h-screen bg-paper-50">
      <Appbar user={user} />
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-8">
        <Balance value={balance} />
        <Users />
      </div>
    </div>
  )
}
