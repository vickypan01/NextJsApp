"use client";

import { FaUser, FaEnvelope, FaKey, FaInfoCircle } from "react-icons/fa";

export default function SignupForm() {
  return (
    <form className="space-y-6">
      {/* Name */}
      <div className="relative">
        <FaUser
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-gray-500
          "
        />

        <input
          type="text"
          placeholder="Name"
          className="
            w-full
            pl-12
            pr-4
            py-3
            rounded-xl
            border
            border-gray-300
            bg-white
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
          "
        />
      </div>

      {/* Email */}
      <div className="relative">
        <FaEnvelope
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-gray-500
          "
        />

        <input
          type="email"
          placeholder="Email"
          className="
            w-full
            pl-12
            pr-4
            py-3
            rounded-xl
            border
            border-gray-300
            bg-white
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
          "
        />
      </div>

      {/* Password */}
      <div className="relative group">
        <FaKey
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-gray-500
          "
        />

        <input
          type="password"
          placeholder="Password"
          className="
            w-full
            pl-12
            pr-12
            py-3
            rounded-xl
            border
            border-gray-300
            bg-white
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
          "
        />

        {/* Info Icon */}
        <div
          className="
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            cursor-pointer
          "
        >
          <FaInfoCircle className="text-indigo-600" />

          {/* Tooltip */}
          <div
            className="
              absolute
              right-0
              top-8
              whitespace-nowrap
              bg-gray-900
              text-white
              text-sm
              px-3
              py-2
              rounded-lg
              shadow-lg
              opacity-0
              invisible
              group-hover:opacity-100
              group-hover:visible
              transition-all
              duration-300
              z-50
            "
          >
            Hello Vikas Pandey 👋
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="
          w-full
          py-3
          rounded-xl
          bg-green-500
          hover:bg-green-600
          text-black
          font-bold
          transition-colors
          duration-300
        "
      >
        CREATE ACCOUNT
      </button>
    </form>
  );
}
