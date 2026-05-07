"use client";

import {
  useSession,
  signIn,
  signOut,
} from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      {!session ? (
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl text-center shadow-2xl">
          <h1 className="text-4xl font-bold mb-4">
            ✨ Welcome Developer
          </h1>

          <p className="text-gray-300 mb-8">
            Login with GitHub to continue
          </p>

          <button
            onClick={() => signIn("github")}
            className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            Login with GitHub
          </button>
        </div>
      ) : (
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl text-center shadow-2xl">
          <img
            src={session.user.image}
            alt="profile"
            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white"
          />

          <h1 className="text-4xl font-bold mb-2">
            🚀 Welcome Back
          </h1>

          <h2 className="text-2xl mb-4">
            {session.user.name}
          </h2>

          <p className="text-gray-300 mb-8 italic">
            "Code. Build. Ship."
          </p>

          <button
            onClick={() => signOut()}
            className="bg-red-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            Logout
          </button>
        </div>
      )}
    </main>
  );
}