import { GetServerSideProps } from 'next'
import { useState, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Layout from '../components/Layout'
import StatsCard from '../components/StatsCard'
import EventsTable from '../components/EventsTable'
import ActivityFeed from '../components/ActivityFeed'
import CommercialCard from '../components/CommercialCard'
import MonthYearFilter from '../components/MonthYearFilter.js'

interface SelectedDate {
  month: number
  year: number
}

interface DashboardProps {
  stats: {
    receita: { valor: string; percentual: string }
    despesas: { valor: string; percentual: string }
    comercial: { leads: number; conversao: number }
    espacos: { agendados: number; realizados: number; experiencia: number }
  }
  eventos: Array<{
    dia: string
    horario: string
    evento: string
    participantes: number
    valor: string
  }>
  atividades: Array<{
    id: string
    usuario: string
    acao: string
    tempo: string
    avatar?: string
    icone?: string
    tipo: 'usuario' | 'sistema' | 'alerta'
  }>
}

export default function Dashboard({ stats, eventos, atividades }: DashboardProps) {
  const today = new Date()
  const [selectedDate, setSelectedDate] = useState<SelectedDate>({
    month: today.getMonth() + 1,
    year: today.getFullYear()
  })
  const [filteredData, setFilteredData] = useState({
    stats,
    eventos,
    atividades
  })
  const [isLoading, setIsLoading] = useState(false)
  const [filterPortalContainer, setFilterPortalContainer] = useState<Element | null>(null)
  
  // Efeito para encontrar o container do filtro no cabeçalho
  useEffect(() => {
    const container = document.getElementById('month-year-filter-container')
    if (container) {
      setFilterPortalContainer(container)
    }
  }, [])
  
  // Função para lidar com a mudança de mês/ano
  const handleDateChange = (month: number, year: number) => {
    filterDataByDate({ month, year });
  }

  // Função para simular filtragem de dados baseado no mês/ano específico
  const filterDataByDate = useCallback((date: SelectedDate) => {
    setIsLoading(true)
    setSelectedDate(date)
    
    // Simular delay de API
    setTimeout(() => {
      // Aqui você faria a filtragem real dos dados baseado no mês/ano específico
      // Por enquanto, vamos simular baseado na data selecionada
      
      // Gerar um multiplicador baseado no mês/ano (simulação)
      const monthOfYear = new Date(date.year, date.month - 1, 1).getTime()
      const baseTime = new Date(today.getFullYear(), 0, 1).getTime()
      const monthIndex = Math.floor((monthOfYear - baseTime) / (1000 * 60 * 60 * 24 * 30))
      
      // Multiplicador baseado no mês do ano (simulação realista)
      const multiplier = 0.8 + (Math.sin(monthIndex) * 0.3) + (Math.random() * 0.2)
      
      const newStats = {
        receita: { 
          valor: `R$ ${(150789 * multiplier).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
          percentual: `+${(12.5 * multiplier).toFixed(1)}% do período anterior`
        },
        despesas: { 
          valor: `R$ ${(45321 * multiplier).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
          percentual: `+${(5.2 * multiplier).toFixed(1)}% do período anterior`
        },
        comercial: { 
          leads: Math.round(78 * multiplier), 
          conversao: Math.round(23 * multiplier) 
        },
        espacos: { 
          agendados: Math.round(15 * multiplier), 
          realizados: Math.round(32 * multiplier), 
          experiencia: 4.8 
        }
      }

      // Filtrar eventos e atividades baseado no mês/ano específico
      // Simular eventos diferentes baseado no mês
      const firstDayOfMonth = new Date(date.year, date.month - 1, 1)
      const dayOfWeek = firstDayOfMonth.getDay()
      const filteredEventos = eventos.slice(0, Math.max(1, dayOfWeek))

      // Simular atividades diferentes baseado na data
      const activitiesCount = Math.max(2, Math.floor(multiplier * 5))
      const filteredAtividades = atividades.slice(0, activitiesCount)

      setFilteredData({
        stats: newStats,
        eventos: filteredEventos,
        atividades: filteredAtividades
      })
      setIsLoading(false)
    }, 300)
  }, [stats, eventos, atividades])

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <StatsCard
              titulo="Receita"
              valor={filteredData.stats.receita.valor}
              percentual={filteredData.stats.receita.percentual}
              icone="attach_money"
              cor="green"
            />
            <StatsCard
              titulo="Despesas"
              valor={filteredData.stats.despesas.valor}
              percentual={filteredData.stats.despesas.percentual}
              icone="money_off"
              cor="red"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <CommercialCard
              leads={filteredData.stats.comercial.leads}
              conversao={filteredData.stats.comercial.conversao}
            />
            
            <div className="bg-white p-6 rounded-lg shadow-sm cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-700 transition-colors duration-200">Gestão de Espaços</h3>
                <span className="material-icons text-purple-500 transition-transform duration-200 hover:scale-110">event_seat</span>
              </div>
              <div className="space-y-4">
                <div className="transition-all duration-200 hover:translate-x-1">
                  <p className="text-sm text-gray-500">Eventos Agendados</p>
                  <p className="text-2xl font-bold transition-all duration-300">{filteredData.stats.espacos.agendados}</p>
                </div>
                <div className="transition-all duration-200 hover:translate-x-1">
                  <p className="text-sm text-gray-500">Eventos Realizados</p>
                  <p className="text-2xl font-bold transition-all duration-300">{filteredData.stats.espacos.realizados}</p>
                </div>
                <div className="transition-all duration-200 hover:translate-x-1">
                  <p className="text-sm text-gray-500">Experiência do Cliente</p>
                  <div className="flex items-center">
                    <p className="text-2xl font-bold mr-2 transition-all duration-300">{filteredData.stats.espacos.experiencia}</p>
                    <span className="material-icons text-yellow-500 transition-transform duration-200 hover:scale-110">star</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <EventsTable eventos={filteredData.eventos} />
        </div>

        <div className="space-y-6">
          {/* Filtro de mês/ano movido para o cabeçalho */}
          {filterPortalContainer && createPortal(
            <MonthYearFilter 
              onDateChange={(date) => filterDataByDate(date)}
              className="flex items-center"
            />,
            filterPortalContainer
          )}
          
          {/* Loading overlay */}
          <div className="relative">
            {isLoading && (
              <div className="absolute inset-0 bg-white bg-opacity-90 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg animate-in fade-in duration-300">
                <div className="flex flex-col items-center space-y-3 p-4">
                  <div className="relative">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-200"></div>
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent absolute top-0 left-0"></div>
                  </div>
                  <span className="text-sm text-gray-600 animate-pulse">Atualizando dados...</span>
                </div>
              </div>
            )}
            <ActivityFeed 
              atividades={filteredData.atividades} 
              onDateChange={filterDataByDate}
            />
          </div>
        </div>
      </div>
    </Layout>
  )
}

export const getServerSideProps: GetServerSideProps = async () => {
  const stats = {
    receita: { valor: "R$ 150.789,00", percentual: "+12.5% do último mês" },
    despesas: { valor: "R$ 45.321,00", percentual: "+5.2% do último mês" },
    comercial: { leads: 78, conversao: 23 },
    espacos: { agendados: 15, realizados: 32, experiencia: 4.8 }
  }

  const eventos = [
    { dia: "Segunda", horario: "09:00 - 11:00", evento: "Workshop de Marketing Digital", participantes: 35, valor: "R$ 1.500,00" },
    { dia: "Terça", horario: "14:00 - 15:30", evento: "Reunião de Vendas Trimestral", participantes: 15, valor: "N/A" },
    { dia: "Quarta", horario: "10:00 - 12:00", evento: "Palestra sobre Liderança", participantes: 50, valor: "R$ 2.000,00" },
    { dia: "Quinta", horario: "18:00 - 20:00", evento: "Happy Hour de Networking", participantes: 80, valor: "R$ 3.200,00" },
    { dia: "Sexta", horario: "11:00 - 12:00", evento: "Sessão de Onboarding Novos Clientes", participantes: 10, valor: "N/A" }
  ]

  const atividades = [
    { id: "1", usuario: "João Silva", acao: "atualizou as permissões do usuário", tempo: "há 2 minutos", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyC7reL0SGYvmrSrG4WCCDHfCCLtkRcqyR8VXHJF-VA7igR9_YD-guhwS-vPyzq17BaBm3cr07TYQ2XsETVlKEWS0Yr8Idx8dE_T1z_GW60mI67vX-5gI9S0DdbKs5kYiPdvqAjAN7q2reRWYFUXOZz_PbRML8ecROwWFLHmYvTqL-4uYJidjIbTpeaBAYsw-VnBQaU9NUUuWBMaQmGhn12qAlu0Iyy59oDCaZmg7v1_7iR72HxNgK2zEe3Uttcwo5ppboNWzsyA", tipo: "usuario" as const },
    { id: "2", usuario: "Sara Johnson", acao: "criou um novo espaço de trabalho", tempo: "há 15 minutos", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCa4S3QOxWoK5ZMwPCyp4quCMGH9vJejJ0Xwe_bMM-BMeyO7lgWzAdohEr2gKUTKdL2yJvZ2eq4qiTgoGm_QklLJ4Mr4UEGy_ZRbkhOamCbb3mEKXuACx9vM6X0wV59MNE-qc8pLUZ0JCGteuhH3m8H1Dm1wgAWLFcgwOnM1XmNjHJNLHqgSNF9xEbM13thKf4JDsTdreamnWS500CYxh9kKRg4cQmqDfDE5ryBTYfnENKX-xqcUcdhF_0sofyNY7ySEUjJrSNxg", tipo: "usuario" as const },
    { id: "3", usuario: "Sistema", acao: "Backup do sistema concluído com sucesso", tempo: "há 1 hora", icone: "cloud_done", tipo: "sistema" as const },
    { id: "4", usuario: "Marcos Davis", acao: "fez login de um novo dispositivo", tempo: "há 2 horas", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8Gxi3C1SJjI6RaIuVrl6DSP7gmST3YE_uZW9zgB5Jg0ZE0SdUgX1X32slOPgYAcGrn5lrxemOWKdphlaGwQjYLhrkEXlQrkz0orzyrwF0jFYQFkIMZrdg8WQTgo95Ry79FEEO1b0aMu3vw_8sdoocZ4dKz9icJSqJMnuJwQRlPbklJtk3UMs327fsitxfmdv2Nqv7zfNB3FsjpwyMn48YEy1zlgYih35kqli8MDKObzzbmWA2s-qCl3HFGySCoMUoZhGx-kafhw", tipo: "usuario" as const },
    { id: "5", usuario: "Sistema", acao: "Alerta de segurança: Tentativas de login com falha detectadas", tempo: "há 3 horas", icone: "security", tipo: "alerta" as const }
  ]

  return {
    props: { stats, eventos, atividades }
  }
}
