import Link from "next/link";
import { Logo } from "@/components/Logo";

const pill = "rounded-full px-5 py-2.5 text-sm font-medium";

export default function Landing() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col px-4 py-6 sm:px-8">
      <header className="flex items-center justify-between">
        <Logo />
      </header>
      <section className="my-auto py-16">
        <h1 className="font-display text-5xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-6xl">
          The right information <span className="text-spark-ink">finds you.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Write your notes. Relib reads them, finds papers on OpenAlex and arXiv, and tells you how each one fits and where it falls short. It explains and
          questions; it never writes your work for you.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/demo" className={`${pill} bg-ink text-paper`}>
            Open the workspace
          </Link>
        </div>
        <p className="mt-4 text-sm text-muted">No sign-in. Your notes are saved in this browser only.</p>
      </section>
      <footer className="text-xs text-muted">Built with Meta Muse Spark · Sources from OpenAlex and arXiv</footer>
    </main>
  );
}
