export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#03080d] px-5 text-white">
      <section className="w-full max-w-md rounded-[28px] border border-white/10 bg-white/[0.07] p-6 text-center shadow-2xl backdrop-blur-2xl">
        <div className="mx-auto mb-5 h-14 w-14 animate-spin rounded-full border-4 border-cyan-300/20 border-t-cyan-300" />
        <h1 className="text-2xl font-black text-cyan-100">DanishWorks AI</h1>
        <p className="mt-2 text-sm text-slate-300">Preparing your career cockpit...</p>
      </section>
    </main>
  );
}
