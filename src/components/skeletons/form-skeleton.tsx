import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface FormSkeletonProps {
  variant?: "default" | "compact" | "large";
}

export function FormSkeleton({ variant = "default" }: FormSkeletonProps) {
  return (
    <div className="space-y-6">
      <Card className="border bg-card p-6">
        {/* Title and description */}
        <div className="mb-6">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="mt-2 h-4 w-72" />
        </div>

        <div className="space-y-6">
          {/* Enable toggle row */}
          <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-4">
            <div>
              <Skeleton className="h-5 w-32" />
              <Skeleton className="mt-1 h-4 w-56" />
            </div>
            <Skeleton className="h-6 w-11 rounded-full" />
          </div>

          {/* Channel/Role selector */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>

          {variant !== "compact" && (
            <>
              {/* Textarea / message area */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-32 w-full rounded-md" />
                <Skeleton className="h-3 w-36" />
              </div>

              {/* Variable helper / extra section */}
              {variant === "large" && (
                <div className="rounded-lg border border-border bg-secondary/30 p-4">
                  <Skeleton className="mb-3 h-4 w-36" />
                  <div className="space-y-2">
                    <Skeleton className="h-12 w-full rounded-lg" />
                    <Skeleton className="h-12 w-full rounded-lg" />
                    <Skeleton className="h-12 w-full rounded-lg" />
                  </div>
                </div>
              )}
            </>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-10 w-32 rounded-md" />
            {variant !== "compact" && (
              <Skeleton className="h-10 w-32 rounded-md" />
            )}
          </div>
        </div>
      </Card>

      {/* Preview card for large variant */}
      {variant === "large" && (
        <Card className="border bg-card p-6">
          <Skeleton className="mb-4 h-6 w-20" />
          <Skeleton className="h-24 w-full rounded-lg" />
        </Card>
      )}
    </div>
  );
}
