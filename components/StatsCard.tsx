interface StatsCardProps {
  titulo: string
  valor: string
  percentual: string
  icone: string
  cor: 'green' | 'red'
  tooltip?: string
}

export default function StatsCard({ titulo, valor, percentual, icone, cor, tooltip }: StatsCardProps) {
  const corClasses = {
    green: 'text-green-500',
    red: 'text-red-500'
  }

  return (
    <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm hover:shadow-md dark:hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-500 border dark:border-dark-border relative group">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <h3 className="text-gray-600 dark:text-dark-muted text-sm transition-colors duration-200">{titulo}</h3>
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
        <span className={`material-icons ${corClasses[cor]} transition-transform duration-200 hover:scale-110`}>{icone}</span>
      </div>
      <p className="text-3xl font-bold mt-2 transition-all duration-300 text-gray-900 dark:text-dark-text">{valor}</p>
      <p className={`${corClasses[cor]} text-sm mt-1 transition-opacity duration-200`}>{percentual}</p>
    </div>
  )
}
