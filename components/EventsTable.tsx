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
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Eventos da Semana</h3>
        <button className="text-gray-600 hover:text-gray-900" title="Sincronizar com Outlook">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.11577 3H10.6383V7.32609L5.11577 10.0326V3Z" fill="#0078D4"></path>
            <path d="M11.3618 3H18.8842V10.7609L11.3618 7.82609V3Z" fill="#0078D4"></path>
            <path d="M5.11577 10.7609L10.6383 13.4674V17.7935L5.11577 21V10.7609Z" fill="#0078D4"></path>
            <path d="M11.3618 13.913L18.8842 17.5V10.7609L11.3618 7.82609V13.913Z" fill="#0078D4"></path>
          </svg>
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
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
              <tr key={index} className={index % 2 === 0 ? "bg-white border-b" : "bg-gray-50 border-b"}>
                <td className="py-4 px-6 font-medium text-gray-900">{evento.dia}</td>
                <td className="py-4 px-6">{evento.horario}</td>
                <td className="py-4 px-6">{evento.evento}</td>
                <td className="py-4 px-6">{evento.participantes}</td>
                <td className="py-4 px-6">{evento.valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
