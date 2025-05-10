"use client"
import { useState } from "react"
import { signIn } from "next-auth/react"

export function SignUp() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess(false)
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name })
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.message || "Sign up failed")
        setLoading(false)
        return
      }
      setSuccess(true)
      // Optionally, sign in the user automatically after signup
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false
      })
      if (result?.error) {
        setError("Sign up succeeded, but sign in failed. Please try to sign in.")
      }
    } catch (err: any) {
      setError(err.message || "Sign up failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="signup-name">
        Name
        <input
          type="text"
          id="signup-name"
          name="name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
      </label><br/>
      <label htmlFor="signup-email">
        Email
        <input
          type="email"
          id="signup-email"
          name="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
      </label><br/>
      <label htmlFor="signup-password">
        Password
        <input
          type="password"
          id="signup-password"
          name="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
      </label><br/>
      <input type="submit" value={loading ? "Signing Up..." : "Sign Up"} disabled={loading} />
      {error && <div style={{ color: "red" }}>{error}</div>}
      {success && <div style={{ color: "green" }}>Sign up successful! You are now signed in.</div>}
    </form>
  )
}
