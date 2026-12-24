type CourseLoadingProps = {
  variant?: "catalog" | "details" | "checkout";
};

function CourseCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white">
      <div className="aspect-video bg-violet-100" />
      <div className="space-y-4 p-5">
        <div className="h-4 w-24 rounded bg-slate-100" />
        <div className="h-6 w-4/5 rounded bg-slate-100" />
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-full bg-violet-100" />
          <div className="h-4 w-28 rounded bg-slate-100" />
        </div>
        <div className="flex items-center justify-between border-t pt-4">
          <div className="h-6 w-20 rounded bg-slate-100" />
          <div className="h-8 w-28 rounded-lg bg-violet-100" />
        </div>
      </div>
    </div>
  );
}

export default function CourseLoading({
  variant = "catalog",
}: CourseLoadingProps) {
  return (
    <div role="status" aria-label="Loading courses" className="w-full">
      {variant === "catalog" ? (
        <div
          aria-hidden="true"
          className="grid gap-5 motion-safe:animate-pulse sm:grid-cols-2 lg:grid-cols-3"
        >
          {Array.from({ length: 6 }, (_, index) => (
            <CourseCardSkeleton key={index} />
          ))}
        </div>
      ) : (
        <div
          aria-hidden="true"
          className={`mt-6 grid items-start motion-safe:animate-pulse ${
            variant === "checkout"
              ? "gap-6 md:grid-cols-[minmax(0,1fr)_20rem]"
              : "gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]"
          }`}
        >
          <div className="space-y-6 rounded-2xl border bg-white p-5 sm:p-8">
            <div className="h-5 w-28 rounded bg-violet-100" />
            <div className="h-9 w-3/4 rounded bg-slate-100" />
            {variant === "checkout" ? (
              <>
                {Array.from({ length: 4 }, (_, index) => (
                  <div key={index} className="space-y-2">
                    <div className="h-4 w-24 rounded bg-slate-100" />
                    <div className="h-12 rounded-xl bg-slate-100" />
                  </div>
                ))}
                <div className="h-11 rounded-xl bg-violet-100" />
              </>
            ) : (
              <>
                <div className="space-y-3">
                  <div className="h-4 rounded bg-slate-100" />
                  <div className="h-4 rounded bg-slate-100" />
                  <div className="h-4 w-2/3 rounded bg-slate-100" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-violet-100" />
                  <div className="h-4 w-32 rounded bg-slate-100" />
                </div>
                <div className="h-10 rounded bg-slate-100" />
              </>
            )}
          </div>
          <CourseCardSkeleton />
        </div>
      )}
    </div>
  );
}
