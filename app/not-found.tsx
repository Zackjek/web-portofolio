import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-intro page-shell grid min-h-[80vh] place-items-center pt-32 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-600">Error 404</p>
        <h1 className="mt-6 text-6xl font-black tracking-[-0.06em] text-gradient md:text-8xl">Page not found.</h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-8 text-zinc-500">
          The page you&apos;re looking for has moved or never existed. Here are a few
          places to go instead.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-lime-300 px-6 py-3 text-sm font-extrabold text-[#17140f] transition-transform hover:-translate-y-0.5"
          >
            Back to home
          </Link>
          <Link
            href="/portofolio"
            className="rounded-full border border-white/12 bg-white/[0.035] px-6 py-3 text-sm font-bold text-white hover:border-white/30"
          >
            See projects
          </Link>
          <Link
            href="/jurnal"
            className="rounded-full border border-white/12 bg-white/[0.035] px-6 py-3 text-sm font-bold text-white hover:border-white/30"
          >
            Read the journal
          </Link>
        </div>
      </div>
    </section>
  );
}
