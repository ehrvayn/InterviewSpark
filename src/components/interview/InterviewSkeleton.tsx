export default function InterviewSkeleton() {
  return (
    <div className="min-h-screen text-neutral-100 overflow-hidden">
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-8 pt-6 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-neutral-700/50 pb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="h-8 w-24 rounded-lg bg-neutral-800/60 animate-pulse" />
              <div className="h-8 w-36 rounded-lg bg-neutral-800/60 animate-pulse" />
              <div className="h-8 w-24 rounded-lg bg-neutral-800/60 animate-pulse" />
            </div>
            <div className="h-8 w-52 rounded-lg bg-neutral-800/60 animate-pulse" />
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-4">
              <div className="h-3 w-16 rounded bg-neutral-800/60 animate-pulse" />
              <div className="h-8 w-24 rounded-lg bg-neutral-800/60 animate-pulse" />
            </div>
            <div className="h-2 w-56 rounded-full bg-neutral-800/60 animate-pulse" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-neutral-800/40 border border-neutral-700/50 rounded-xl p-8 backdrop-blur-sm space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-neutral-700/40 animate-pulse" />
              <div className="h-3 w-28 rounded bg-neutral-700/40 animate-pulse" />
            </div>
            <div className="space-y-3">
              <div className="h-4 w-full rounded-lg bg-neutral-700/30 animate-pulse" />
              <div className="h-4 w-11/12 rounded-lg bg-neutral-700/30 animate-pulse" />
              <div className="h-4 w-4/5 rounded-lg bg-neutral-700/30 animate-pulse" />
            </div>
          </div>

          <div className="bg-neutral-800/40 border border-neutral-700/50 rounded-xl p-8 backdrop-blur-sm space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-neutral-700/40 animate-pulse" />
                <div className="h-3 w-32 rounded bg-neutral-700/40 animate-pulse" />
              </div>
              <div className="h-3 w-20 rounded bg-neutral-700/30 animate-pulse" />
            </div>
            <div className="space-y-3">
              <div className="h-4 w-full rounded-lg bg-neutral-700/30 animate-pulse" />
              <div className="h-4 w-full rounded-lg bg-neutral-700/30 animate-pulse" />
              <div className="h-4 w-3/4 rounded-lg bg-neutral-700/30 animate-pulse" />
              <div className="h-4 w-1/2 rounded-lg bg-neutral-700/30 animate-pulse" />
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-neutral-700/50">
              <div className="h-10 w-full sm:w-48 rounded-lg bg-neutral-700/30 animate-pulse" />
              <div className="flex gap-4 w-full sm:w-auto">
                <div className="h-10 w-28 rounded-lg bg-neutral-700/30 animate-pulse" />
                <div className="h-10 w-40 rounded-lg bg-neutral-700/30 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
