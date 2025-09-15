interface ModernStatsCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: string
  iconColor: string
  trend?: {
    direction: 'up' | 'down'
    value: string
    color: string
  }
  progress?: {
    percentage: number
    color: string
  }
  onClick?: () => void
  className?: string
  tooltip?: string
}

export default function ModernStatsCard({ 
  title, 
  value, 
  subtitle, 
  icon, 
  iconColor, 
  trend, 
  progress, 
  onClick,
  className = '',
  tooltip
}: ModernStatsCardProps) {
  return (
    <div 
      className={`bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm hover:shadow-lg dark:hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border dark:border-dark-border relative group ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-dark-text transition-colors">{title}</h3>
          {tooltip && (
            <div className="relative">
              <span className="material-icons text-gray-400 dark:text-dark-muted text-sm cursor-help hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-200">info</span>
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 dark:bg-dark-surface text-white dark:text-dark-text text-xs rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-10">
                {tooltip}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900 dark:border-t-dark-surface"></div>
              </div>
            </div>
          )}
        </div>
        <span className={`material-icons text-2xl ${iconColor} transition-transform duration-200 hover:scale-110`}>
          {icon}
        </span>
      </div>
      
      <p className="text-4xl font-bold text-gray-900 dark:text-dark-text transition-colors mb-2">{value}</p>
      
      {subtitle && (
        <p className="text-sm text-gray-500 dark:text-dark-muted transition-colors">{subtitle}</p>
      )}
      
      {trend && (
        <div className={`flex items-center mt-3 ${trend.color}`}>
          <span className="material-icons text-base mr-1">
            {trend.direction === 'up' ? 'arrow_upward' : 'arrow_downward'}
          </span>
          <span className="text-sm font-medium">{trend.value}</span>
        </div>
      )}
      
      {progress && (
        <div className="mt-4">
          <div className="w-full bg-gray-200 dark:bg-dark-border rounded-full h-2.5">
            <div 
              className={`h-2.5 rounded-full transition-all duration-500 ${progress.color}`}
              style={{ width: `${progress.percentage}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 dark:text-dark-muted mt-1">{progress.percentage}% concluído</p>
        </div>
      )}
    </div>
  )
}