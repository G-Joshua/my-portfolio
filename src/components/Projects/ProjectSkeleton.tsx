export function ProjectSkeleton() {
  return (
    <div className="project-skeleton" aria-label="Loading repository">
      <div className="skeleton-line h-5 w-2/3" />
      <div className="mt-5 space-y-3">
        <div className="skeleton-line h-3 w-full" />
        <div className="skeleton-line h-3 w-5/6" />
        <div className="skeleton-line h-3 w-3/5" />
      </div>
      <div className="mt-6 flex gap-2">
        <div className="skeleton-pill" />
        <div className="skeleton-pill" />
        <div className="skeleton-pill" />
      </div>
      <div className="mt-8 grid grid-cols-3 gap-3">
        <div className="skeleton-line h-10" />
        <div className="skeleton-line h-10" />
        <div className="skeleton-line h-10" />
      </div>
    </div>
  );
}

export function ProjectSkeletonGrid() {
  return (
    <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <ProjectSkeleton key={index} />
      ))}
    </div>
  );
}
