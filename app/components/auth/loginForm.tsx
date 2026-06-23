"use client";

export default function LoginForm() {
  return (
    <form className="space-y-5">
      {/* <h1 className="text-5xl font-bold text-white">Welcome Back</h1> */}

      <input
        className="w-full p-4 bg-white border border-navy-500/60 rounded-xl"
        placeholder="Email"
      />

      <input
        type="password"
        className="w-full p-4 bg-white border border-navy-500/60 rounded-xl"
        placeholder="Password"
      />

      <button className="w-full p-4 rounded-xl bg-green-500 text-black font-bold">
        LOGIN
      </button>
    </form>
  );
}
