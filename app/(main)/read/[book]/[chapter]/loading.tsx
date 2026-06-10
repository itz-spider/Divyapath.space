import { Skeleton } from "@/components/ui/skeleton";

export default function ReaderLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
      {/* Chapter header skeleton */}
      <div className="mb-8 text-center space-y-3">
        <Skeleton className="h-5 w-32 mx-auto" />
        <Skeleton className="h-8 w-64 mx-auto" />
      </div>

      {/* Verse skeletons - mimicking text lines */}
      <div className="space-y-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <Skeleton className="h-4 w-6 flex-shrink-0 mt-1" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-11/12" />
              <Skeleton className="h-5 w-4/5" />
              <div className="flex gap-2 mt-3">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom toolbar skeleton */}
      <div className="fixed bottom-0 left-0 right-0 border-t bg-background/80 backdrop-blur-lg">
        <div className="mx-auto max-w-3xl px-4 py-3">
          <div className="flex items-center justify-between">
            <Skeleton className="h-8 w-16" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-8 w-8" />
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-8 w-8" />
            </div>
            <Skeleton className="h-8 w-8" />
          </div>
        </div>
      </div>
    </div>
  );
}
