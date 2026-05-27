"use client";

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 animate-pulse">
      <div className="h-4 w-1/3 rounded bg-slate-700 mb-4" />
      <div className="space-y-3">
        <div className="h-3 w-full rounded bg-slate-800" />
        <div className="h-3 w-2/3 rounded bg-slate-800" />
      </div>
      <div className="mt-6 h-10 rounded-lg bg-slate-800" />
    </div>
  );
}

export function SkeletonStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 animate-pulse">
          <div className="h-3 w-20 rounded bg-slate-700 mb-3" />
          <div className="h-8 w-16 rounded bg-slate-800" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonTable() {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 animate-pulse">
      <div className="h-4 w-40 rounded bg-slate-700 mb-6" />
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full bg-slate-800" />
            <div className="h-3 flex-1 rounded bg-slate-800" />
            <div className="h-3 w-20 rounded bg-slate-800" />
          </div>
        ))}
      </div>
    </div>
  );
}
