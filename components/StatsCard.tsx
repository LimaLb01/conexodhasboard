interface StatsCardProps {
  titulo: string
  valor: string
  percentual: string
  icone: string
  cor: 'green' | 'red'
}

export default function StatsCard({ titulo, valor, percentual, icone, cor }: StatsCardProps) {
  const corClasses = {
    green: 'text-green-500',
    red: 'text-red-500'
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex justify-between items-start">
        <h3 className="text-gray-600 text-sm">{titulo}</h3>
        <span className={`material-icons ${corClasses[cor]}`}>{icone}</span>
      </div>
      <p className="text-3xl font-bold mt-2">{valor}</p>
      <p className={`${corClasses[cor]} text-sm mt-1`}>{percentual}</p>
    </div>
  )
}
