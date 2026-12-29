import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 font-mono">
      <h1 className="font-display text-6xl font-bold">404</h1>
      <p className="mt-4 text-muted">This page could not be found.</p>
      <Link href="/" className="mt-8 w-fit text-brand underline">Back to portfolio</Link>
    </main>
  );
}
