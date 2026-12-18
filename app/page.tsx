import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <header className="flex h-20 items-center justify-between bg-gray-200 px-10">
        <span className="text-2xl font-bold">TaskFlow</span>
        <Link href="#" className="font-semibold">
          Login
        </Link>
      </header>

      {/* Hero section */}
      <main className="mx-auto max-w-6xl px-8 py-20">
        <h1 className="text-5xl font-bold leading-tight md:text-6xl">
          Organize your tasks. Simplify your work.
        </h1>
        <p className="mt-4 text-xl text-gray-600">
          Plan, track and finish your tasks from one simple dashboard.
        </p>
        <Link
          href="/signup"
          className="mt-8 inline-block rounded-lg bg-violet-700 px-8 py-4 font-semibold text-white hover:bg-violet-800"
        >
          Get Started
        </Link>

        {/* Hero image placeholder */}
        <div className="mt-12 flex h-72 items-center justify-center rounded-lg bg-gray-200 text-gray-500">
          Hero Image
        </div>
      </main>
    </div>
  );
}