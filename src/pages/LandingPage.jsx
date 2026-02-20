import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#0ea5e938,transparent_34%),radial-gradient(circle_at_80%_0%,#22c55e26,transparent_30%),radial-gradient(circle_at_50%_100%,#1e293b80,transparent_40%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(15,23,42,0.15),rgba(2,6,23,0.9))]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-10 sm:py-14">
        <header className="flex justify-between items-center mb-20 sm:mb-28">
          <h1 className="text-2xl font-semibold tracking-tight">Exam Prep</h1>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition"
            >
              Sign Up
            </Link>
          </div>
        </header>

        <main className="max-w-4xl">
          <p className="text-cyan-300 text-xs sm:text-sm uppercase tracking-[0.25em] mb-5">
            AI Assisted Preparation
          </p>
          <h2 className="text-4xl sm:text-6xl leading-tight font-semibold mb-6">
            A focused workspace
            <br />
            for serious exam preparation.
          </h2>
          <p className="text-slate-300 text-lg sm:text-xl mb-10 max-w-2xl leading-relaxed">
            Practice with structured questions, get evaluated responses, and
            track progress with clarity and consistency.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/login"
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-6 py-3 rounded-xl border border-white/30 hover:bg-white/10 transition"
            >
              Sign Up
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
