interface Evento {
  dia: string
  horario: string
  evento: string
  participantes: number
  valor: string
}

interface EventsTableProps {
  eventos: Evento[]
}

export default function EventsTable({ eventos }: EventsTableProps) {
  return (
    <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm hover:shadow-md dark:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold dark:text-dark-text transition-colors duration-200">Eventos da Semana</h3>
        <button className="text-gray-600 hover:text-gray-900 dark:text-dark-muted dark:hover:text-dark-text transition-all duration-200 hover:scale-110" title="Sincronizar com Outlook">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.11577 3H10.6383V7.32609L5.11577 10.0326V3Z" fill="#0078D4"></path>
            <path d="M11.3618 3H18.8842V10.7609L11.3618 7.82609V3Z" fill="#0078D4"></path>
            <path d="M5.11577 10.7609L10.6383 13.4674V17.7935L5.11577 21V10.7609Z" fill="#0078D4"></path>
            <path d="M11.3618 13.913L18.8842 17.5V10.7609L11.3618 7.82609V13.913Z" fill="#0078D4"></path>
          </svg>
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-dark-muted">
          <thead className="text-xs text-gray-700 dark:text-dark-text uppercase bg-gray-50 dark:bg-dark-surface">
            <tr>
              <th className="py-3 px-6" scope="col">Dia</th>
              <th className="py-3 px-6" scope="col">Horário</th>
              <th className="py-3 px-6" scope="col">Evento</th>
              <th className="py-3 px-6" scope="col">Participantes</th>
              <th className="py-3 px-6" scope="col">Valor</th>
            </tr>
          </thead>
          <tbody>
            {eventos.map((evento, index) => (
              <tr key={index} className={`${index % 2 === 0 ? "bg-white dark:bg-dark-card border-b dark:border-dark-border" : "bg-gray-50 dark:bg-dark-surface border-b dark:border-dark-border"} hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200 animate-in fade-in slide-in-from-left`} style={{animationDelay: `${index * 100}ms`}}>
                <td className="py-4 px-6 font-medium text-gray-900 dark:text-dark-text transition-colors duration-200">{evento.dia}</td>
                <td className="py-4 px-6 dark:text-dark-muted transition-colors duration-200">{evento.horario}</td>
                <td className="py-4 px-6 dark:text-dark-muted transition-colors duration-200">{evento.evento}</td>
                <td className="py-4 px-6 dark:text-dark-muted transition-colors duration-200">{evento.participantes}</td>
                <td className="py-4 px-6 dark:text-dark-muted transition-colors duration-200">{evento.valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
