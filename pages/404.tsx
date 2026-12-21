import Link from "next/link";

export default function error404() {
  return (
    <div className="min-h-screen px-4 py-16 sm:px-6 sm:py-24 md:grid md:place-items-center lg:px-8">
      <div className="mx-auto max-w-max">
        <main className="sm:flex sm:items-center">
          <p className="inline-block -rotate-3 rounded-xl border-[3px] border-ink bg-sticker-pink px-4 py-1 font-display text-4xl text-ink shadow-hard-lg sm:text-5xl">
            404
          </p>
          <div className="mt-8 sm:ml-8 sm:mt-0">
            <h1 className="font-display text-4xl text-ink sm:text-5xl">
              Page not found
            </h1>
            <p className="mt-2 -rotate-1 font-marker text-lg text-zinc-700">
              Please check the URL in the address bar and try again.
            </p>
            <div className="mt-10">
              <Link
                href="/"
                className="inline-block -rotate-1 rounded-md border-[3px] border-ink bg-ink px-4 py-2 font-display text-sm text-sticker-yellow shadow-[4px_4px_0_#ff5d8f] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-marker-blue focus-visible:ring-offset-2 motion-reduce:transform-none">
                Go back home
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
