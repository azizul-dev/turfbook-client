// Grey boxes in the shape of a dashboard page, shown while it loads
export default function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="skeleton h-9 w-64" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="skeleton h-28" />
        ))}
      </div>
      <div className="skeleton h-72 w-full" />
    </div>
  );
}
