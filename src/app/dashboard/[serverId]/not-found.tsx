import Link from "next/link";

export default function ServerNotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/10">
        <svg
          className="h-8 w-8 text-orange-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <h1 className="mt-6 text-2xl font-bold text-white">Server not found</h1>
      <p className="mt-2 text-center text-sm text-slate-400">
        The server you are looking for does not exist or you don&apos;t have access to it.
      </p>
      <Link
        href="/dashboard"
        className="mt-8 inline-flex items-center justify-center rounded-md bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        Back to servers
      </Link>
    </div>
  );
}
