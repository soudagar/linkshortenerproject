import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 dark:from-black dark:to-zinc-900 flex items-center">
      <main className="mx-auto max-w-4xl py-24 px-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50">
          Shorten links, share smarter
        </h1>

        <p className="mt-4 text-lg text-zinc-700 dark:text-zinc-400">
          Create memorable short links, track clicks, and customize slugs — fast and secure.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link href="/dashboard" className="rounded-full bg-black text-white px-6 py-3 font-medium hover:opacity-95">
            Get started
          </Link>
          <Link href="/dashboard" className="rounded-full border border-zinc-200 px-6 py-3 text-zinc-800 dark:text-zinc-200">
            Try demo
          </Link>
        </div>

        <section className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="p-6 bg-white rounded-lg shadow-sm dark:bg-zinc-800">
            <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-50">Fast short links</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">Create short, readable URLs with custom slugs.</p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-sm dark:bg-zinc-800">
            <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-50">Analytics</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">See click counts and referrers for each link.</p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-sm dark:bg-zinc-800">
            <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-50">Secure</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">Signed-in users can manage and delete their links.</p>
          </div>
        </section>

        <footer className="mt-12 text-sm text-zinc-500">Built with Next.js · Link Shortener</footer>
      </main>
    </div>
  );
}
