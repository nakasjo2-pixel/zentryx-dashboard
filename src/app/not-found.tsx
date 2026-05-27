import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4">
      <h1 className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
        404
      </h1>
      <p className="mt-4 text-xl font-medium text-white">Page not found</p>
      <p className="mt-2 text-sm text-slate-400">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/dashboard"
        className="mt-8 inline-flex items-center justify-center rounded-md bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        Go back to dashboard
      </Link>
    </div>
  );
}
