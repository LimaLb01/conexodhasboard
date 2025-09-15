import { useState, useEffect, useRef } from 'react'

interface SelectedDate {
  day: number
  month: number
  year: number
}

interface CompactCalendarProps {
  onDateChange: (selectedDate: SelectedDate) => void
  className?: string
}

const months = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Juli o', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
]

const daysOfWeek = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

export default function CompactCalendar({ onDateChange, className = '' }: CompactCalendarProps) {
  const today = new Date()
  const [selectedDate, setSelectedDate] = useState<SelectedDate>({
    day: today.getDate(),
    month: today.getMonth() + 1,
    year: today.getFullYear()
  })
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const calendarRef = useRef<HTMLDivElement>(null)

  // Fechar calendário quando clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false)
      }
    }

    if (isCalendarOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isCalendarOpen])

  // Gerar dias do calendário
  const generateCalendarDays = () => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1)
    const lastDayOfMonth = new Date(viewYear, viewMonth + 1, 0)
    const firstDayWeekday = firstDayOfMonth.getDay()
    const daysInMonth = lastDayOfMonth.getDate()

    const days = []

    // Dias vazios no início
    for (let i = 0; i < firstDayWeekday; i++) {
      days.push(null)
    }

    // Dias do mês
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }

    return days
  }

  // Verificar se é o dia atual
  const isToday = (day: number) => {
    return day === today.getDate() && 
           viewMonth === today.getMonth() && 
           viewYear === today.getFullYear()
  }

  // Verificar se é o dia selecionado
  const isSelected = (day: number) => {
    return day === selectedDate.day && 
           viewMonth === selectedDate.month - 1 && 
           viewYear === selectedDate.year
  }

  // Handle seleção de dia
  const handleDayClick = (day: number) => {
    const newDate = {
      day,
      month: viewMonth + 1,
      year: viewYear
    }
    setSelectedDate(newDate)
    onDateChange(newDate)
    setIsCalendarOpen(false)
  }

  // Navegar mês
  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (viewMonth === 0) {
        setViewMonth(11)
        setViewYear(viewYear - 1)
      } else {
        setViewMonth(viewMonth - 1)
      }
    } else {
      if (viewMonth === 11) {
        setViewMonth(0)
        setViewYear(viewYear + 1)
      } else {
        setViewMonth(viewMonth + 1)
      }
    }
  }

  // Ir para hoje
  const goToToday = () => {
    const todayDate = {
      day: today.getDate(),
      month: today.getMonth() + 1,
      year: today.getFullYear()
    }
    setSelectedDate(todayDate)
    setViewMonth(today.getMonth())
    setViewYear(today.getFullYear())
    onDateChange(todayDate)
    setIsCalendarOpen(false)
  }

  // Formatar data para exibição
  const formatDate = () => {
    return `${selectedDate.day.toString().padStart(2, '0')}/${selectedDate.month.toString().padStart(2, '0')}/${selectedDate.year}`
  }

  // Load saved date from localStorage
  useEffect(() => {
    const savedDate = localStorage.getItem('dashboard-selected-date')
    if (savedDate) {
      try {
        const parsed = JSON.parse(savedDate)
        setSelectedDate(parsed)
        setViewMonth(parsed.month - 1)
        setViewYear(parsed.year)
        onDateChange(parsed)
      } catch {
        onDateChange(selectedDate)
      }
    } else {
      onDateChange(selectedDate)
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('dashboard-selected-date', JSON.stringify(selectedDate))
  }, [selectedDate])

  const calendarDays = generateCalendarDays()

  return (
    <div className={`relative ${className}`} ref={calendarRef}>
      {/* Ícone de calendário compacto */}
      <button
        onClick={() => setIsCalendarOpen(!isCalendarOpen)}
        className="flex items-center space-x-2 text-gray-600 dark:text-dark-muted hover:text-gray-900 dark:hover:text-dark-text transition-colors group"
        title="Alterar data"
      >
        <span className="material-icons text-lg group-hover:scale-110 transition-transform">
          calendar_today
        </span>
        <span className="text-sm font-medium">
          {formatDate()}
        </span>
      </button>

      {/* Modal do calendário */}
      {isCalendarOpen && (
        <div className="absolute top-full right-0 mt-2 z-50">
          <div className="bg-white dark:bg-dark-card rounded-lg shadow-xl border border-gray-200 dark:border-dark-border p-4 w-72 animate-in slide-in-from-top-2 duration-200 transition-colors">
            {/* Header do calendário */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-1 hover:bg-gray-100 dark:hover:bg-dark-surface rounded-lg transition-colors"
              >
                <span className="material-icons text-gray-600 dark:text-dark-muted">chevron_left</span>
              </button>
              
              <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text">
                {months[viewMonth]} {viewYear}
              </h3>
              
              <button
                onClick={() => navigateMonth('next')}
                className="p-1 hover:bg-gray-100 dark:hover:bg-dark-surface rounded-lg transition-colors"
              >
                <span className="material-icons text-gray-600 dark:text-dark-muted">chevron_right</span>
              </button>
            </div>

            {/* Dias da semana */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {daysOfWeek.map((day, index) => (
                <div key={index} className="text-center text-xs font-medium text-gray-500 dark:text-dark-muted py-2 transition-colors">
                  {day}
                </div>
              ))}
            </div>

            {/* Grid de dias */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {calendarDays.map((day, index) => (
                <div key={index} className="aspect-square">
                  {day ? (
                    <button
                      onClick={() => handleDayClick(day)}
                      className={`w-full h-full flex items-center justify-center text-sm rounded-lg transition-all hover:bg-gray-100 dark:hover:bg-dark-surface ${
                        isSelected(day)
                          ? 'bg-blue-600 dark:bg-blue-600 text-white hover:bg-blue-700 dark:hover:bg-blue-700'
                          : isToday(day)
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold'
                          : 'text-gray-700 dark:text-dark-text'
                      }`}
                    >
                      {day}
                    </button>
                  ) : (
                    <div></div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer com botões */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-dark-border transition-colors">
              <button
                onClick={goToToday}
                className="px-3 py-1.5 text-sm bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-lg transition-colors"
              >
                Hoje
              </button>
              
              <button
                onClick={() => setIsCalendarOpen(false)}
                className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-dark-surface hover:bg-gray-200 dark:hover:bg-dark-border text-gray-700 dark:text-dark-text rounded-lg transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

