import Link from 'next/link'

interface CommercialCardProps {
  leads: number
  conversao: number
}

export default function CommercialCard({ leads, conversao }: CommercialCardProps) {
  return (
    <Link href="/comercial">
      <div className="bg-white p-6 rounded-lg shadow-sm cursor-pointer hover:shadow-lg transition-shadow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-700">Comercial</h3>
          <i className="fab fa-whatsapp text-2xl text-green-500"></i>
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500">Leads Qualificados</p>
            <p className="text-2xl font-bold">{leads}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Taxa de Conversão</p>
            <p className="text-2xl font-bold">{conversao}%</p>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-green-500 h-2.5 rounded-full" 
                style={{ width: `${conversao}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
