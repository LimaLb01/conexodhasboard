import { GetServerSideProps } from 'next'
import { useState, useCallback } from 'react'
import Layout from '../components/Layout'
import MetricCard from '../components/MetricCard'
import SalesFunnelChart from '../components/SalesFunnelChart'
import WhatsAppLeads from '../components/WhatsAppLeads'
import CompactCalendar from '../components/CompactCalendar'

interface ComercialData {
  metrics: {
    leadsQualificados: {
      value: number
      trend: { direction: 'up' | 'down'; value: string; color: string }
    }
    taxaConversao: {
      value: number
      trend: { direction: 'up' | 'down'; value: string; color: string }
    }
    vendasMes: {
      value: string
      meta: string
      percentage: number
    }
  }
  funnelData: {
    visitantes: number
    leads: number
    oportunidades: number
    clientes: number
  }
  whatsappLeads: {
    novos: number
    emNegociacao: number
    propostaEnviada: number
    fechados: number
    perdidos: number
  }
}

interface ComercialProps {
  comercialData: ComercialData
}

export default function Comercial({ comercialData }: ComercialProps) {
  const [filteredData, setFilteredData] = useState(comercialData)
  const [isLoading, setIsLoading] = useState(false)

  // Função para simular filtragem de dados baseado na data específica
  const filterDataByDate = useCallback((date: { day: number; month: number; year: number }) => {
    setIsLoading(true)
    
    // Simular delay de API
    setTimeout(() => {
      // Gerar multiplicador baseado na data (simulação)
      const dayOfYear = new Date(date.year, date.month - 1, date.day).getTime()
      const baseTime = new Date().getTime()
      const dayIndex = Math.floor((dayOfYear - baseTime) / (1000 * 60 * 60 * 24))
      
      // Multiplicador baseado na data (simulação realista)
      const multiplier = 0.7 + (Math.sin(dayIndex / 15) * 0.4) + (Math.random() * 0.3)
      
      const newData = {
        metrics: {
          leadsQualificados: {
            value: Math.round(78 * multiplier),
            trend: { 
              direction: multiplier > 0.9 ? 'up' : 'down' as 'up' | 'down',
              value: `${Math.abs(5 * multiplier).toFixed(0)} em relação à semana passada`,
              color: multiplier > 0.9 ? 'text-green-600' : 'text-red-600'
            }
          },
          taxaConversao: {
            value: Math.round(23 * multiplier),
            trend: { 
              direction: multiplier > 0.8 ? 'up' : 'down' as 'up' | 'down',
              value: `${Math.abs(2 * multiplier).toFixed(0)}% em relação ao mês passado`,
              color: multiplier > 0.8 ? 'text-green-600' : 'text-red-600'
            }
          },
          vendasMes: {
            value: `R$ ${(45890 * multiplier).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
            meta: 'Meta: R$ 60.000,00',
            percentage: Math.round(76 * multiplier)
          }
        },
        funnelData: {
          visitantes: Math.round(1200 * multiplier),
          leads: Math.round(350 * multiplier),
          oportunidades: Math.round(78 * multiplier),
          clientes: Math.round(18 * multiplier)
        },
        whatsappLeads: {
          novos: Math.round(12 * multiplier),
          emNegociacao: Math.round(8 * multiplier),
          propostaEnviada: Math.round(5 * multiplier),
          fechados: Math.round(3 * multiplier),
          perdidos: Math.round(4 * multiplier)
        }
      }
      
      setFilteredData(newData)
      setIsLoading(false)
    }, 300)
  }, [comercialData])

  return (
    <Layout title="Dashboard Conexo - Comercial" description="Painel Comercial - Métricas e progresso das operações comerciais">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Painel Comercial</h2>
            <p className="text-gray-600">Métricas e progresso das operações comerciais.</p>
          </div>
          
          {/* Calendário compacto */}
          <CompactCalendar 
            onDateChange={filterDataByDate}
            className="hidden md:block"
          />
        </div>
      </div>

      {/* Loading overlay */}
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="text-sm text-gray-600">Atualizando dados...</span>
            </div>
          </div>
        )}

        {/* Métricas principais */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <MetricCard
            title="Leads Qualificados"
            value={filteredData.metrics.leadsQualificados.value}
            icon="person_add"
            iconColor="text-blue-500"
            trend={filteredData.metrics.leadsQualificados.trend}
          />
          
          <MetricCard
            title="Taxa de Conversão"
            value={`${filteredData.metrics.taxaConversao.value}%`}
            icon="percent"
            iconColor="text-yellow-500"
            trend={filteredData.metrics.taxaConversao.trend}
          />
          
          <MetricCard
            title="Vendas do Mês"
            value={filteredData.metrics.vendasMes.value}
            subtitle={filteredData.metrics.vendasMes.meta}
            icon="monetization_on"
            iconColor="text-green-500"
            progress={{
              percentage: filteredData.metrics.vendasMes.percentage,
              color: 'bg-green-500'
            }}
          />
        </div>

        {/* Gráfico e Leads WhatsApp */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <SalesFunnelChart data={filteredData.funnelData} />
          </div>
          
          <div className="lg:col-span-2">
            <WhatsAppLeads 
              leads={filteredData.whatsappLeads}
              showLinkToLeads={true}
            />
          </div>
        </div>
      </div>
    </Layout>
  )
}

export const getServerSideProps: GetServerSideProps = async () => {
  // Aqui você pode buscar dados de uma API real
  const comercialData: ComercialData = {
    metrics: {
      leadsQualificados: {
        value: 78,
        trend: { direction: 'up', value: '+5 em relação à semana passada', color: 'text-green-600' }
      },
      taxaConversao: {
        value: 23,
        trend: { direction: 'down', value: '-2% em relação ao mês passado', color: 'text-red-600' }
      },
      vendasMes: {
        value: 'R$ 45.890,00',
        meta: 'Meta: R$ 60.000,00',
        percentage: 76
      }
    },
    funnelData: {
      visitantes: 1200,
      leads: 350,
      oportunidades: 78,
      clientes: 18
    },
    whatsappLeads: {
      novos: 12,
      emNegociacao: 8,
      propostaEnviada: 5,
      fechados: 3,
      perdidos: 4
    }
  }

  return {
    props: { comercialData }
  }
}
