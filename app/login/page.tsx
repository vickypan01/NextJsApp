"use client";

import { useState } from "react";
import LoginForm from "../components/auth/loginForm";
import SignupForm from "../components/auth/signupForm";

export default function LoginPage() {
  const [tab, setTab] = useState<"login" | "signup">("login");

  return (
    <main
      className="
        min-h-screen
        flex
        flex-col
        items-center
        justify-center
        px-6
        bg-gradient-to-br
        from-indigo-600
        via-purple-500
        to-pink-500
      "
    >
      {/* Heading */}
      <h1
        className="
          text-5xl
          md:text-6xl
          font-bold
          text-white
          mb-10
          text-center
          tracking-wide
          drop-shadow-lg
        "
        style={{ fontFamily: "Roboto, sans-serif" }}
      >
        Welcome to AI World !
      </h1>

      {/* Card */}
      <div
        className="
          w-full
          max-w-md
          rounded-3xl
          bg-white/95
          shadow-2xl
          overflow-hidden
        "
      >
        {/* Tabs */}
        <div className="flex border-b">
          <button
            onClick={() => setTab("login")}
            className={`
              flex-1
              py-4
              font-semibold
              transition-all
              duration-300
              ${
                tab === "login"
                  ? "text-indigo-600 border-b-4 border-indigo-600"
                  : "text-gray-500"
              }
            `}
          >
            Login
          </button>

          <button
            onClick={() => setTab("signup")}
            className={`
              flex-1
              py-4
              font-semibold
              transition-all
              duration-300
              ${
                tab === "signup"
                  ? "text-indigo-600 border-b-4 border-indigo-600"
                  : "text-gray-500"
              }
            `}
          >
            Sign Up
          </button>
        </div>

        {/* Forms */}
        <div className="relative min-h-[350px] p-8">
          <div
            className={`
              absolute
              inset-0
              p-8
              transition-opacity
              duration-300
              ${
                tab === "login"
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }
            `}
          >
            <LoginForm />
          </div>

          <div
            className={`
              absolute
              inset-0
              p-8
              transition-opacity
              duration-300
              ${
                tab === "signup"
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }
            `}
          >
            <SignupForm />
          </div>
        </div>
      </div>
    </main>
  );
}
