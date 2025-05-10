"use client"

import { signIn } from "next-auth/react"
import { useState } from "react" 
import { SignInCredentials } from "./(auth)/signin"

export function SignInCredentials2() {
     const [loading, setLoading] = useState(false)
    return(
        <>
         <div className="flex flex-col gap-2">
                <button 
                  className="bg-gray-800 text-white rounded-md px-4 py-2 flex items-center justify-center gap-2" 
                  onClick={() => signIn("github")}
                  disabled={loading}
                >
                  Sign in with GitHub
                </button>
                <button 
                  className="bg-blue-600 text-white rounded-md px-4 py-2 flex items-center justify-center gap-2" 
                  onClick={() => signIn("google")}
                  disabled={loading}
                >
                  Sign in with Google
                </button>
        
                <SignInCredentials />
              </div>
        </>
    )
}