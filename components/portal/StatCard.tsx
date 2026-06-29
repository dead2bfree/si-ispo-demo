interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  colorClass?: string;
}

export function StatCard({
  title,
  value,
  subtitle,
  colorClass = "text-primary",
}: StatCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className={`mt-1 text-3xl font-bold ${colorClass}`}>{value}</p>
      {subtitle && <p className="mt-1 text-xs text-gray-400">{subtitle}</p>}
    </div>
  );
}
