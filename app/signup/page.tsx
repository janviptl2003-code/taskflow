import Link from "next/link";

export default function SignUp() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <header className="flex h-20 items-center justify-between bg-gray-200 px-10">
        <Link href="/" className="text-2xl font-bold">
          TaskFlow
        </Link>
        <Link href="#" className="font-semibold">
          Login
        </Link>
      </header>

      {/* Sign up card */}
      <main className="mx-auto mt-16 w-full max-w-md rounded-xl bg-gray-100 p-8">
        <h1 className="text-3xl font-bold">Create your account</h1>

        <div className="mt-8 space-y-5">
          <input
            type="text"
            placeholder="Full name"
            className="h-12 w-full rounded-lg bg-white px-5 outline-none placeholder:text-gray-400"
          />
          <input
            type="email"
            placeholder="Email"
            className="h-12 w-full rounded-lg bg-white px-5 outline-none placeholder:text-gray-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="h-12 w-full rounded-lg bg-white px-5 outline-none placeholder:text-gray-400"
          />
          <Link
            href="/dashboard"
            className="flex h-12 w-full items-center justify-center rounded-lg bg-violet-700 font-semibold text-white hover:bg-violet-800"
          >
            Sign Up
          </Link>
        </div>
      </main>
    </div>
  );
}