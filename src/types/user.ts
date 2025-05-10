import { Session } from "next-auth"

export interface User {
  id: string
  email: string
  password?: string
  name?: string | null
  image?: string | null
  role?: string | null
  expires?: string
}

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      email: string
      name?: string | null
      image?: string | null
      role?: string | null
    }
  }
  interface User {
    role?: string | null
  }
}
