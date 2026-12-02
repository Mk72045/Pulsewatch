// Grey blocks that stand in for the list while it loads.
// `grid` makes them match the two-column monitor grid.
export default function ListSkeleton({
  grid = false,
  label = "Loading monitors...",
}) {
  const count = grid ? 4 : 3;

  return (
    <div
      role="status"
      className={grid ? "grid gap-4 lg:grid-cols-2" : "space-y-3"}
    >
      <span className="sr-only">{label}</span>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className={`animate-pulse rounded-2xl bg-slate-200 motion-reduce:animate-none ${
            grid ? "h-56" : "h-24"
          }`}
        />
      ))}
    </div>
  );
}
