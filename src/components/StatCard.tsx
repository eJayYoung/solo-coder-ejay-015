interface StatCardProps {
  title: string
  value: string | number
  unit?: string
  trend?: 'up' | 'down' | 'same'
  trendValue?: string
  icon: React.ReactNode
  color?: 'cyan' | 'blue' | 'green' | 'orange' | 'purple'
}

const colorClasses = {
  cyan: 'bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200 dark:border-cyan-500/30',
  blue: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/30',
  green: 'bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/30',
  orange: 'bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/30',
  purple: 'bg-purple-50 dark:bg-purple-500/10 border-purple-200 dark:border-purple-500/30',
}

const iconColorClasses = {
  cyan: 'text-cyan-500',
  blue: 'text-blue-500',
  green: 'text-green-500',
  orange: 'text-orange-500',
  purple: 'text-purple-500',
}

export function StatCard({
  title,
  value,
  unit,
  trend,
  trendValue,
  icon,
  color = 'cyan',
}: StatCardProps) {
  return (
    <div className={`rounded-xl border p-4 ${colorClasses[color]}`}>
      <div className="flex items-start justify-between mb-2">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</span>
        {trend && trendValue && (
          <span
            className={`text-xs font-medium ${
              trend === 'up'
                ? 'text-green-500'
                : trend === 'down'
                ? 'text-red-500'
                : 'text-gray-400'
            }`}
          >
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1">
        <span className={`${iconColorClasses[color]} mr-2`}>{icon}</span>
        <span className="text-2xl font-bold text-gray-900 dark:text-white">{value}</span>
        {unit && <span className="text-sm text-gray-500 dark:text-gray-400">{unit}</span>}
      </div>
    </div>
  )
}
