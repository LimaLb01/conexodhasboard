import Link from 'next/link'

interface LeadStatus {
  title: string
  description: string
  count: number
  color?: string
}

interface WhatsAppLeadsProps {
  leads?: {
    novos: number
    emNegociacao: number
    propostaEnviada: number
    fechados: number
    perdidos: number
  }
  showLinkToLeads?: boolean
}

export default function WhatsAppLeads({ 
  leads = {
    novos: 12,
    emNegociacao: 8,
    propostaEnviada: 5,
    fechados: 3,
    perdidos: 4
  },
  showLinkToLeads = true
}: WhatsAppLeadsProps) {
  const leadStatuses: LeadStatus[] = [
    {
      title: 'Novos',
      description: 'Aguardando contato',
      count: leads.novos
    },
    {
      title: 'Em Negociação',
      description: 'Conversa iniciada',
      count: leads.emNegociacao
    },
    {
      title: 'Proposta Enviada',
      description: 'Aguardando resposta',
      count: leads.propostaEnviada
    },
    {
      title: 'Fechados',
      description: 'Convertidos este mês',
      count: leads.fechados,
      color: 'text-green-600'
    },
    {
      title: 'Perdidos',
      description: 'Não convertidos',
      count: leads.perdidos,
      color: 'text-red-600'
    }
  ]

  const CardContent = () => (
    <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm hover:shadow-md dark:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-700 dark:text-dark-text">Leads do WhatsApp</h3>
        <i className="fab fa-whatsapp text-2xl text-green-500"></i>
      </div>
      
      <div className="space-y-4">
        {leadStatuses.map((status, index) => (
          <div key={index} className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700 dark:text-dark-text">{status.title}</p>
              <p className="text-xs text-gray-500 dark:text-dark-muted">{status.description}</p>
            </div>
            <p className={`text-lg font-bold ${status.color || 'text-gray-900 dark:text-dark-text'}`}>
              {status.count}
            </p>
          </div>
        ))}
      </div>
      
      {showLinkToLeads && (
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-dark-border">
          <div className="flex items-center justify-center">
            <span className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors flex items-center">
              <span className="material-icons text-sm mr-1">launch</span>
              Ver todos os leads
            </span>
          </div>
        </div>
      )}
    </div>
  )

  if (showLinkToLeads) {
    return (
      <Link href="/comercial/leads">
        <div className="cursor-pointer">
          <CardContent />
        </div>
      </Link>
    )
  }

  return <CardContent />
}
