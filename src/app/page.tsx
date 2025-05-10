"use client";
import { useState } from "react";
import { SignInCredentials } from "@/components/(auth)/signin";
import { SignUp } from "@/components/(auth)/signup";

export default function Home() {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <button
            className={`px-4 py-2 mx-2 rounded-md ${
              !isSignUp ? 'bg-blue-500 text-white' : 'bg-gray-500'
            }`}
            onClick={() => setIsSignUp(false)}
          >
            Sign In
          </button>
          <button
            className={`px-4 py-2 mx-2 rounded-md ${
              isSignUp ? 'bg-blue-500 text-white' : 'bg-gray-500'
            }`}
            onClick={() => setIsSignUp(true)}
          >
            Sign Up
          </button>
        </div>
        {isSignUp ? <SignUp /> : <SignInCredentials />}
      </div>
    </div>
  );
}
