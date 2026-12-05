import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-space px-4 text-center text-ice">
      <p className="font-mono text-sm tracking-[0.4em] text-gold">404 · LOST IN SPACE</p>
      <h1 className="mt-4 font-display text-5xl font-extrabold sm:text-6xl">
        This planet <span className="gold-text">doesn&apos;t exist.</span>
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The page you&apos;re looking for drifted out of the Ghazanfar Dev universe. Let&apos;s get you
        back to solid ground.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-gold px-6 py-3 text-sm font-bold text-space transition hover:bg-gold-soft"
      >
        Back to Home
      </Link>
    </main>
  );
}
