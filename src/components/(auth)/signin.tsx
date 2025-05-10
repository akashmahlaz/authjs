"use client"
import { signIn } from "next-auth/react"

export function SignInCredentials() {
  const credentialsAction = (formData: FormData) => {
    signIn("credentials", {
      email: formData.get('email') as string,
      password: formData.get('password') as string
    })
  }
 
  return (
    <form action={credentialsAction}>
      <label htmlFor="credentials-email">
        Email
        <input type="email" id="credentials-email" name="email" />
      </label><br/>
      <label htmlFor="credentials-password">
        Password
        <input type="password" id="credentials-password" name="password" />
      </label>
      <input type="submit" value="Sign In" />
    </form>
  )
}