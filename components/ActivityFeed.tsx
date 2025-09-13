import CompactCalendar from './CompactCalendar'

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
  onDateChange?: (selectedDate: { day: number; month: number; year: number }) => void
}

export default function ActivityFeed({ atividades, onDateChange }: ActivityFeedProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Atividade Recente</h3>
        {onDateChange && (
          <CompactCalendar 
            onDateChange={onDateChange}
            className="ml-4"
          />
        )}
      </div>
      <div className="space-y-6">
        {atividades.map((atividade) => (
          <div key={atividade.id} className="flex items-start space-x-3">
            {atividade.tipo === 'usuario' && atividade.avatar ? (
              <img 
                alt="Avatar do usuário" 
                className="w-8 h-8 rounded-full" 
                src={atividade.avatar}
              />
            ) : (
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                atividade.tipo === 'alerta' ? 'bg-red-100' : 'bg-gray-200'
              }`}>
                <span className={`material-icons text-lg ${
                  atividade.tipo === 'alerta' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {atividade.icone || 'storage'}
                </span>
              </div>
            )}
            <div>
              <p className="text-sm">
                {atividade.tipo === 'usuario' ? (
                  <>
                    <span className="font-medium">{atividade.usuario}</span> {atividade.acao}
                  </>
                ) : (
                  atividade.acao
                )}
              </p>
              <p className="text-xs text-gray-500">{atividade.tempo}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
