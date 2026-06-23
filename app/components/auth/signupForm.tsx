"use client";

export default function SignupForm() {
  return (
    <form className="space-y-5">
      {/* <h1 className="text-5xl font-bold text-white">Join The Future</h1> */}

      <input
        placeholder="Name"
        className="w-full p-4 bg-white border border-navy-500/60 rounded-xl"
      />

      <input
        placeholder="Email"
        className="w-full p-4 bg-white border border-navy-500/60 rounded-xl"
      />

      <input
        placeholder="Password"
        type="password"
        className="w-full p-4 bg-white border border-navy-500/60 rounded-xl"
      />

      <button className="w-full p-4 rounded-xl bg-green-500 text-black font-bold">
        CREATE ACCOUNT
      </button>
    </form>
  );
}
