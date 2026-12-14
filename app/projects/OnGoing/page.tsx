
export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-6 text-white">
      <div className="text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 text-sm text-yellow-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-yellow-400" />
          Work in Progress
        </div>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Currently Ongoing<span className="text-yellow-400">.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-neutral-400 sm:text-lg">
          This project is currently under development.
          I am working on making things better. Stay tuned!
        </p>

        <p className="mt-10 text-sm text-neutral-600">
          Thank you for your patience.
        </p>
      </div>
    </main>
  );
}
