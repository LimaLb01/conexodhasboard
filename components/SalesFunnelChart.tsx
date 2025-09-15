import { useEffect, useRef } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface SalesFunnelChartProps {
  data?: {
    visitantes: number
    leads: number
    oportunidades: number
    clientes: number
  }
}

export default function SalesFunnelChart({ 
  data = { visitantes: 1200, leads: 350, oportunidades: 78, clientes: 18 } 
}: SalesFunnelChartProps) {
  const { isDark } = useTheme()
  const chartData = {
    labels: ['Visitantes', 'Leads', 'Oportunidades', 'Clientes'],
    datasets: [
      {
        label: 'Número de Pessoas',
        data: [data.visitantes, data.leads, data.oportunidades, data.clientes],
        backgroundColor: [
          'rgba(59, 130, 246, 0.5)',   // Blue
          'rgba(239, 68, 68, 0.5)',    // Red
          'rgba(245, 158, 11, 0.5)',   // Yellow
          'rgba(34, 197, 94, 0.5)'     // Green
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(34, 197, 94, 1)'
        ],
        borderWidth: 1,
        borderRadius: 4,
        borderSkipped: false,
      }
    ]
  }

  const options = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: 'Visão Geral do Funil',
        font: {
          size: 16,
          weight: 'bold'
        },
        color: isDark ? '#E5E7EB' : '#374151'
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#374151',
        borderWidth: 1,
        callbacks: {
          label: function(context: any) {
            return `${context.parsed.x.toLocaleString('pt-BR')} pessoas`
          }
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: {
          color: isDarkMode ? 'rgba(156, 163, 175, 0.2)' : 'rgba(107, 114, 128, 0.1)'
        },
        ticks: {
          color: isDarkMode ? '#9CA3AF' : '#6B7280',
          callback: function(value: any) {
            return value.toLocaleString('pt-BR')
          }
        }
      },
      y: {
        grid: {
          display: false
        },
        ticks: {
          color: isDarkMode ? '#E5E7EB' : '#374151',
          font: {
            weight: '500'
          }
        }
      }
    },
    animation: {
      duration: 1000,
      easing: 'easeInOutQuart'
    }
  }

  return (
    <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm dark:shadow-lg transition-all duration-300">
      <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-dark-text">Funil de Vendas</h3>
      <div className="h-80">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  )
}
