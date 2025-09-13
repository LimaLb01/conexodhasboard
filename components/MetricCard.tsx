interface MetricCardProps {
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
}

export default function MetricCard({ 
  title, 
  value, 
  subtitle, 
  icon, 
  iconColor, 
  trend, 
  progress, 
  onClick,
  className = '' 
}: MetricCardProps) {
  return (
    <div 
      className={`bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
        <span className={`material-icons text-2xl ${iconColor}`}>
          {icon}
        </span>
      </div>
      
      <p className="text-4xl font-bold text-gray-900">{value}</p>
      
      {subtitle && (
        <p className="text-sm text-gray-500 mt-2">{subtitle}</p>
      )}
      
      {trend && (
        <p className={`text-sm ${trend.color} flex items-center mt-2`}>
          <span className="material-icons text-base mr-1">
            {trend.direction === 'up' ? 'arrow_upward' : 'arrow_downward'}
          </span>
          <span>{trend.value}</span>
        </p>
      )}
      
      {progress && (
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
          <div 
            className={`h-2.5 rounded-full ${progress.color}`}
            style={{ width: `${progress.percentage}%` }}
          ></div>
        </div>
      )}
    </div>
  )
}
