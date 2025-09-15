import { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import ModernStatsCard from './ModernStatsCard'

interface MetricData {
  receita: {
    valor: string
    percentual: string
    trend: { direction: 'up' | 'down'; value: string; color: string }
  }
  despesas: {
    valor: string
    percentual: string
    trend: { direction: 'up' | 'down'; value: string; color: string }
  }
  lucro: {
    valor: string
    percentual: string
    trend: { direction: 'up' | 'down'; value: string; color: string }
  }
  roi: {
    valor: string
    percentual: string
    trend: { direction: 'up' | 'down'; value: string; color: string }
  }
  leads: {
    valor: number
    meta: number
    percentual: number
    trend: { direction: 'up' | 'down'; value: string; color: string }
  }
  conversao: {
    valor: number
    meta: number
    percentual: number
    trend: { direction: 'up' | 'down'; value: string; color: string }
  }
  ticketMedio: {
    valor: string
    percentual: string
    trend: { direction: 'up' | 'down'; value: string; color: string }
  }
  satisfacao: {
    valor: number
    percentual: number
    trend: { direction: 'up' | 'down'; value: string; color: string }
  }
}

interface AdvancedMetricsProps {
  period?: string
  onPeriodChange?: (period: string) => void
}

const mockData: Record<string, MetricData> = {
  '7d': {
    receita: {
      valor: 'R$ 28.450,00',
      percentual: '+12.5%',
      trend: { direction: 'up', value: '+12.5% vs. semana anterior', color: 'text-green-600' }
    },
    despesas: {
      valor: 'R$ 18.320,00',
      percentual: '-3.2%',
      trend: { direction: 'down', value: '-3.2% vs. semana anterior', color: 'text-green-600' }
    },
    lucro: {
      valor: 'R$ 10.130,00',
      percentual: '+35.6%',
      trend: { direction: 'up', value: '+35.6% vs. semana anterior', color: 'text-green-600' }
    },
    roi: {
      valor: '55.2%',
      percentual: '+8.1%',
      trend: { direction: 'up', value: '+8.1% vs. semana anterior', color: 'text-green-600' }
    },
    leads: {
      valor: 45,
      meta: 50,
      percentual: 90,
      trend: { direction: 'up', value: '+15 novos leads', color: 'text-green-600' }
    },
    conversao: {
      valor: 28,
      meta: 25,
      percentual: 112,
      trend: { direction: 'up', value: '+3% vs. meta', color: 'text-green-600' }
    },
    ticketMedio: {
      valor: 'R$ 1.850,00',
      percentual: '+5.8%',
      trend: { direction: 'up', value: '+5.8% vs. semana anterior', color: 'text-green-600' }
    },
    satisfacao: {
      valor: 4.7,
      percentual: 94,
      trend: { direction: 'up', value: '+0.2 pontos', color: 'text-green-600' }
    }
  },
  '30d': {
    receita: {
      valor: 'R$ 125.430,00',
      percentual: '+8.3%',
      trend: { direction: 'up', value: '+8.3% vs. mês anterior', color: 'text-green-600' }
    },
    despesas: {
      valor: 'R$ 87.650,00',
      percentual: '-1.8%',
      trend: { direction: 'down', value: '-1.8% vs. mês anterior', color: 'text-green-600' }
    },
    lucro: {
      valor: 'R$ 37.780,00',
      percentual: '+28.4%',
      trend: { direction: 'up', value: '+28.4% vs. mês anterior', color: 'text-green-600' }
    },
    roi: {
      valor: '43.1%',
      percentual: '+12.7%',
      trend: { direction: 'up', value: '+12.7% vs. mês anterior', color: 'text-green-600' }
    },
    leads: {
      valor: 186,
      meta: 200,
      percentual: 93,
      trend: { direction: 'up', value: '+24 vs. mês anterior', color: 'text-green-600' }
    },
    conversao: {
      valor: 23,
      meta: 25,
      percentual: 92,
      trend: { direction: 'down', value: '-2% vs. meta', color: 'text-red-600' }
    },
    ticketMedio: {
      valor: 'R$ 2.150,00',
      percentual: '+12.3%',
      trend: { direction: 'up', value: '+12.3% vs. mês anterior', color: 'text-green-600' }
    },
    satisfacao: {
      valor: 4.6,
      percentual: 92,
      trend: { direction: 'up', value: '+0.1 pontos', color: 'text-green-600' }
    }
  },
  '90d': {
    receita: {
      valor: 'R$ 368.920,00',
      percentual: '+15.2%',
      trend: { direction: 'up', value: '+15.2% vs. trimestre anterior', color: 'text-green-600' }
    },
    despesas: {
      valor: 'R$ 245.180,00',
      percentual: '+2.1%',
      trend: { direction: 'up', value: '+2.1% vs. trimestre anterior', color: 'text-red-600' }
    },
    lucro: {
      valor: 'R$ 123.740,00',
      percentual: '+42.8%',
      trend: { direction: 'up', value: '+42.8% vs. trimestre anterior', color: 'text-green-600' }
    },
    roi: {
      valor: '50.5%',
      percentual: '+18.3%',
      trend: { direction: 'up', value: '+18.3% vs. trimestre anterior', color: 'text-green-600' }
    },
    leads: {
      valor: 542,
      meta: 600,
      percentual: 90,
      trend: { direction: 'up', value: '+87 vs. trimestre anterior', color: 'text-green-600' }
    },
    conversao: {
      valor: 24,
      meta: 25,
      percentual: 96,
      trend: { direction: 'up', value: '+1% vs. trimestre anterior', color: 'text-green-600' }
    },
    ticketMedio: {
      valor: 'R$ 2.280,00',
      percentual: '+18.7%',
      trend: { direction: 'up', value: '+18.7% vs. trimestre anterior', color: 'text-green-600' }
    },
    satisfacao: {
      valor: 4.5,
      percentual: 90,
      trend: { direction: 'down', value: '-0.1 pontos', color: 'text-red-600' }
    }
  }
}

export function AdvancedMetrics({ period = '30d', onPeriodChange }: AdvancedMetricsProps) {
  const { theme } = useTheme()
  const [selectedPeriod, setSelectedPeriod] = useState(period)
  const [data, setData] = useState<MetricData>(mockData[period])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    // Simular carregamento de dados
    setTimeout(() => {
      setData(mockData[selectedPeriod] || mockData['30d'])
      setIsLoading(false)
    }, 500)
  }, [selectedPeriod])

  const handlePeriodChange = (newPeriod: string) => {
    setSelectedPeriod(newPeriod)
    onPeriodChange?.(newPeriod)
  }

  const periodOptions = [
    { value: '7d', label: 'Últimos 7 dias' },
    { value: '30d', label: 'Últimos 30 dias' },
    { value: '90d', label: 'Últimos 90 dias' }
  ]

  return (
    <div className="space-y-6">
      {/* Header com filtros */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-dark-text transition-colors">
            Métricas Avançadas
          </h2>
          <p className="text-gray-600 dark:text-dark-muted transition-colors">
            Análise detalhada do desempenho do negócio
          </p>
        </div>
        
        <div className="flex gap-2">
          {periodOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handlePeriodChange(option.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedPeriod === option.value
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-dark-card text-gray-700 dark:text-dark-text hover:bg-gray-200 dark:hover:bg-dark-border'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Loading overlay */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="text-sm text-gray-600 dark:text-dark-muted">Carregando métricas...</span>
          </div>
        </div>
      )}

      {/* Métricas Financeiras */}
      {!isLoading && (
        <>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text mb-4 transition-colors">
              Métricas Financeiras
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <ModernStatsCard
                title="Receita Total"
                value={data.receita.valor}
                icon="attach_money"
                iconColor="text-green-500"
                trend={data.receita.trend}
                tooltip="Soma de todas as receitas no período selecionado"
              />
              
              <ModernStatsCard
                title="Despesas Totais"
                value={data.despesas.valor}
                icon="money_off"
                iconColor="text-red-500"
                trend={data.despesas.trend}
                tooltip="Soma de todas as despesas no período selecionado"
              />
              
              <ModernStatsCard
                title="Lucro Líquido"
                value={data.lucro.valor}
                icon="trending_up"
                iconColor="text-blue-500"
                trend={data.lucro.trend}
                tooltip="Receita total menos despesas totais"
              />
              
              <ModernStatsCard
                title="ROI"
                value={data.roi.valor}
                icon="percent"
                iconColor="text-purple-500"
                trend={data.roi.trend}
                tooltip="Retorno sobre investimento (Return on Investment)"
              />
            </div>
          </div>

          {/* Métricas Comerciais */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text mb-4 transition-colors">
              Métricas Comerciais
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <ModernStatsCard
                title="Leads Gerados"
                value={data.leads.valor}
                subtitle={`Meta: ${data.leads.meta}`}
                icon="person_add"
                iconColor="text-indigo-500"
                trend={data.leads.trend}
                progress={{
                  percentage: data.leads.percentual,
                  color: data.leads.percentual >= 100 ? 'bg-green-500' : 'bg-yellow-500'
                }}
                tooltip="Número total de leads gerados no período"
              />
              
              <ModernStatsCard
                title="Taxa de Conversão"
                value={`${data.conversao.valor}%`}
                subtitle={`Meta: ${data.conversao.meta}%`}
                icon="conversion"
                iconColor="text-orange-500"
                trend={data.conversao.trend}
                progress={{
                  percentage: data.conversao.percentual,
                  color: data.conversao.percentual >= 100 ? 'bg-green-500' : 'bg-red-500'
                }}
                tooltip="Percentual de leads que se tornaram clientes"
              />
              
              <ModernStatsCard
                title="Ticket Médio"
                value={data.ticketMedio.valor}
                icon="receipt_long"
                iconColor="text-teal-500"
                trend={data.ticketMedio.trend}
                tooltip="Valor médio por venda realizada"
              />
              
              <ModernStatsCard
                title="Satisfação"
                value={`${data.satisfacao.valor}/5`}
                icon="star"
                iconColor="text-yellow-500"
                trend={data.satisfacao.trend}
                progress={{
                  percentage: data.satisfacao.percentual,
                  color: data.satisfacao.percentual >= 90 ? 'bg-green-500' : data.satisfacao.percentual >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                }}
                tooltip="Nota média de satisfação dos clientes (escala de 1 a 5)"
              />
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default AdvancedMetrics