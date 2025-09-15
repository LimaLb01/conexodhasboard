import Link from 'next/link'

interface CommercialCardProps {
  leads: number
  conversao: number
  leadsTooltip?: string
  conversaoTooltip?: string
}

export default function CommercialCard({ leads, conversao, leadsTooltip, conversaoTooltip }: CommercialCardProps) {
  return (
    <Link href="/comercial">
      <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm cursor-pointer hover:shadow-lg dark:hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-500 border dark:border-dark-border relative group">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-dark-text transition-colors duration-200">Comercial</h3>
          <i className="fab fa-whatsapp text-2xl text-green-500 transition-transform duration-200 hover:scale-110"></i>
        </div>
        <div className="space-y-4">
          <div className="transition-all duration-200 hover:translate-x-1">
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500 dark:text-dark-muted transition-colors duration-200">Leads Qualificados</p>
              {leadsTooltip && (
                <div className="relative">
                  <span className="material-icons text-gray-400 dark:text-dark-muted text-sm cursor-help hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-200">info</span>
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 dark:bg-dark-surface text-white dark:text-dark-text text-xs rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-10">
                    {leadsTooltip}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900 dark:border-t-dark-surface"></div>
                  </div>
                </div>
              )}
            </div>
            <p className="text-2xl font-bold transition-all duration-300 text-gray-900 dark:text-dark-text">{leads}</p>
          </div>
          <div className="transition-all duration-200 hover:translate-x-1">
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500 dark:text-dark-muted transition-colors duration-200">Taxa de Conversão</p>
              {conversaoTooltip && (
                <div className="relative">
                  <span className="material-icons text-gray-400 dark:text-dark-muted text-sm cursor-help hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-200">info</span>
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 dark:bg-dark-surface text-white dark:text-dark-text text-xs rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-10">
                    {conversaoTooltip}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900 dark:border-t-dark-surface"></div>
                  </div>
                </div>
              )}
            </div>
            <p className="text-2xl font-bold transition-all duration-300 text-gray-900 dark:text-dark-text">{conversao}%</p>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 dark:bg-dark-border rounded-full h-2.5 overflow-hidden">
              <div 
                className="bg-green-500 h-2.5 rounded-full transition-all duration-1000 ease-out animate-in slide-in-from-left" 
                style={{ width: `${conversao}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
