import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#03080d] px-5 text-white">
      <section className="w-full max-w-lg rounded-[28px] border border-white/10 bg-white/[0.07] p-8 text-center shadow-2xl backdrop-blur-2xl">
        <p className="text-sm font-bold uppercase tracking-wide text-cyan-200">404</p>
        <h1 className="mt-3 text-3xl font-black">Page not found</h1>
        <p className="mt-3 text-slate-300">
          This career path does not exist yet. Go back to DanishWorks AI and continue building.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-2xl bg-cyan-400 px-5 py-3 font-black text-black"
        >
          Back to Home
        </Link>
      </section>
    </main>
  );
}
