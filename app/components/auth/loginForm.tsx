"use client";

import { useState } from "react";
import { FaUser, FaKey, FaInfoCircle } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../lib/authSlice";
import { useLoginMutation } from "../../service_slices/authService";

export default function LoginForm() {
  const router = useRouter();

  const dispatch = useDispatch();

  const [isRedirecting, setIsRedirecting] = useState(false);

  const [login, { isLoading, error }] = useLoginMutation();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    try {
      const response = await login({
        username,
        password,
      }).unwrap();

      dispatch(
        setCredentials({
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
          user: {
            id: response.id,
            username: response.username,
            email: response.email,
          },
        }),
      );

      localStorage.setItem("accessToken", response.accessToken);
      localStorage.setItem("refreshToken", response.refreshToken);
      document.cookie = `accessToken=${response.accessToken}; path=/`;
      document.cookie = `refreshToken=${response.refreshToken}; path=/`;
      setIsRedirecting(true);
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
    }
  };

  const loading = isLoading || isRedirecting;

  return (
    <form className="space-y-6" onSubmit={handleLogin}>
      {loading && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gray-200 overflow-hidden">
          <div className="h-full bg-indigo-600 animate-[loading_2s_linear_infinite]" />
        </div>
      )}

      <div className="relative">
        <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

        <input
          name="username"
          type="text"
          placeholder="Username"
          required
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Password */}
      <div className="relative group">
        <FaKey className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className="w-full pl-12 pr-12 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <div className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer">
          <FaInfoCircle className="text-indigo-600" />

          <div className="absolute right-0 top-8 whitespace-nowrap bg-gray-900 text-white text-sm px-3 py-2 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-lg z-50">
            Username: emilys 👋 <br />
            Password: emilyspass
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold transition-colors"
      >
        {isLoading
          ? "Authenticating..."
          : isRedirecting
            ? "Redirecting..."
            : "Login"}
      </button>

      {error && (
        <p className="text-red-500 text-md text-center bg-red-100 p-2 rounded-md mt-2">
          Invalid username or password ...!
        </p>
      )}
    </form>
  );
}
