interface Atividade {
  id: string
  usuario: string
  acao: string
  tempo: string
  avatar?: string
  icone?: string
  tipo: 'usuario' | 'sistema' | 'alerta'
}

interface ActivityFeedProps {
  atividades: Atividade[]
  onDateChange?: (selectedDate: { month: number; year: number }) => void
  tooltip?: string
}

export default function ActivityFeed({ atividades, onDateChange, tooltip }: ActivityFeedProps) {
  return (
    <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-500 border dark:border-dark-border relative group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-dark-text transition-colors duration-200">Atividades Recentes</h3>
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
      </div>
      <div className="space-y-3">
        {atividades.map((atividade, index) => (
          <div key={atividade.id} className="flex items-start space-x-3 hover:bg-gray-50 dark:hover:bg-dark-surface p-2 rounded-lg transition-all duration-200 animate-in fade-in slide-in-from-right" style={{animationDelay: `${index * 150}ms`}}>
            {atividade.tipo === 'usuario' && atividade.avatar ? (
              <img 
                alt="Avatar do usuário" 
                className="w-8 h-8 rounded-full transition-transform duration-200 hover:scale-110" 
                src={atividade.avatar}
              />
            ) : (
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 ${
                atividade.tipo === 'alerta' ? 'bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50' : 'bg-gray-200 hover:bg-gray-300 dark:bg-dark-surface dark:hover:bg-dark-border'
              }`}>
                <span className={`material-icons text-lg transition-colors duration-200 ${
                  atividade.tipo === 'alerta' ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-dark-muted'
                }`}>
                  {atividade.icone || 'storage'}
                </span>
              </div>
            )}
            <div className="transition-all duration-200">
              <p className="text-sm transition-colors duration-200 text-gray-700 dark:text-dark-text">
                {atividade.tipo === 'usuario' ? (
                  <>
                    <span className="font-medium transition-colors duration-200 text-gray-900 dark:text-dark-text">{atividade.usuario}</span> {atividade.acao}
                  </>
                ) : (
                  atividade.acao
                )}
              </p>
              <p className="text-xs text-gray-500 dark:text-dark-muted transition-colors duration-200">{atividade.tempo}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
