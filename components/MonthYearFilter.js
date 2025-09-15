import React, { useState, useEffect, useRef } from 'react'

const MonthYearFilter = ({ onDateChange, className = '' }) => {
  const today = new Date()
  const [selectedDate, setSelectedDate] = useState({
    month: today.getMonth() + 1,
    year: today.getFullYear()
  })
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filterMode, setFilterMode] = useState('single') // 'single' ou 'range'
  const [dateRange, setDateRange] = useState({
    start: { month: today.getMonth() + 1, year: today.getFullYear() },
    end: { month: today.getMonth() + 1, year: today.getFullYear() }
  })
  const [isSelectingEnd, setIsSelectingEnd] = useState(false)
  const filterRef = useRef(null)

  // Fechar filtro quando clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setIsFilterOpen(false)
      }
    }

    if (isFilterOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isFilterOpen])

  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ]

  // Verificar se é o mês atual
  const isCurrentMonth = (month) => {
    return month === today.getMonth() && viewYear === today.getFullYear()
  }

  // Verificar se é o mês selecionado
  const isSelectedMonth = (month) => {
    if (filterMode === 'single') {
      return month === selectedDate.month - 1 && viewYear === selectedDate.year
    } else {
      const currentDate = new Date(viewYear, month)
      const startDate = new Date(dateRange.start.year, dateRange.start.month - 1)
      const endDate = new Date(dateRange.end.year, dateRange.end.month - 1)
      return currentDate >= startDate && currentDate <= endDate
    }
  }
  
  // Verificar se é o mês de início do período
  const isStartMonth = (month) => {
    return filterMode === 'range' && month === dateRange.start.month - 1 && viewYear === dateRange.start.year
  }
  
  // Verificar se é o mês de fim do período
  const isEndMonth = (month) => {
    return filterMode === 'range' && month === dateRange.end.month - 1 && viewYear === dateRange.end.year
  }
  
  // Alternar modo de filtro
  const toggleFilterMode = () => {
    const newMode = filterMode === 'single' ? 'range' : 'single'
    setFilterMode(newMode)
    setIsSelectingEnd(false)
    
    if (newMode === 'single') {
      onDateChange(selectedDate)
    } else {
      setDateRange({
        start: selectedDate,
        end: selectedDate
      })
    }
  }

  // Handle seleção de mês
  const handleMonthClick = (month) => {
    const newDate = {
      month: month + 1,
      year: viewYear
    }
    
    if (filterMode === 'single') {
      setSelectedDate(newDate)
      onDateChange(newDate)
      setIsFilterOpen(false)
    } else {
      // Modo de período
      if (!isSelectingEnd) {
        setDateRange(prev => ({ ...prev, start: newDate, end: newDate }))
        setIsSelectingEnd(true)
      } else {
        const startDate = new Date(dateRange.start.year, dateRange.start.month - 1)
        const endDate = new Date(newDate.year, newDate.month - 1)
        
        if (endDate >= startDate) {
          setDateRange(prev => ({ ...prev, end: newDate }))
          onDateChange({ type: 'range', start: dateRange.start, end: newDate })
          setIsFilterOpen(false)
          setIsSelectingEnd(false)
        } else {
          // Se a data final for anterior à inicial, reinicia a seleção
          setDateRange(prev => ({ ...prev, start: newDate, end: newDate }))
        }
      }
    }
  }

  // Navegar ano
  const navigateYear = (direction) => {
    if (direction === 'prev') {
      setViewYear(viewYear - 1)
    } else {
      setViewYear(viewYear + 1)
    }
  }

  // Ir para mês atual
  const goToCurrentMonth = () => {
    const currentDate = {
      month: today.getMonth() + 1,
      year: today.getFullYear()
    }
    setSelectedDate(currentDate)
    setViewMonth(today.getMonth())
    setViewYear(today.getFullYear())
    onDateChange(currentDate)
    setIsFilterOpen(false)
  }

  // Formatar data para exibição
  const formatDate = () => {
    if (filterMode === 'single') {
      return `${months[selectedDate.month - 1]} ${selectedDate.year}`
    } else {
      const startMonth = months[dateRange.start.month - 1].substring(0, 3)
      const endMonth = months[dateRange.end.month - 1].substring(0, 3)
      
      if (dateRange.start.year === dateRange.end.year) {
        return `${startMonth} - ${endMonth} ${dateRange.start.year}`
      } else {
        return `${startMonth}/${dateRange.start.year} - ${endMonth}/${dateRange.end.year}`
      }
    }
  }

  // Load saved date from localStorage
  useEffect(() => {
    const savedDate = localStorage.getItem('dashboard-selected-month-year')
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
    localStorage.setItem('dashboard-selected-month-year', JSON.stringify(selectedDate))
  }, [selectedDate])

  return (
    <div className={`relative ${className}`} ref={filterRef}>
      {/* Botão de filtro minimalista com ícone de calendário e texto */}
      <button
        onClick={() => setIsFilterOpen(!isFilterOpen)}
        className="flex items-center px-2 py-1 bg-white dark:bg-dark-surface text-blue-600 dark:text-blue-400 rounded-md hover:bg-blue-50 dark:hover:bg-dark-border transition-all border border-gray-200 dark:border-dark-border"
        title={`Filtrar por ${formatDate()}`}
      >
        <span className="material-icons text-sm mr-1">
          calendar_month
        </span>
        <span className="text-xs font-medium text-gray-700 dark:text-dark-text">
          {formatDate()}
        </span>
      </button>

      {/* Modal do filtro */}
      {isFilterOpen && (
        <div className="absolute top-full right-0 mt-2 z-50">
          <div className="bg-white dark:bg-dark-card rounded-lg shadow-xl border border-gray-200 dark:border-dark-border p-4 w-72 max-h-96 overflow-y-auto transition-colors">
            {/* Toggle de modo */}
            <div className="flex items-center justify-center mb-3">
              <div className="flex bg-gray-100 dark:bg-dark-surface rounded-lg p-1 transition-colors">
                <button
                  onClick={() => setFilterMode('single')}
                  className={`px-3 py-1 text-xs rounded-md transition-all ${
                    filterMode === 'single'
                      ? 'bg-white dark:bg-dark-card text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-600 dark:text-dark-muted hover:text-gray-800 dark:hover:text-dark-text'
                  }`}
                >
                  Mês Único
                </button>
                <button
                  onClick={() => setFilterMode('range')}
                  className={`px-3 py-1 text-xs rounded-md transition-all ${
                    filterMode === 'range'
                      ? 'bg-white dark:bg-dark-card text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-600 dark:text-dark-muted hover:text-gray-800 dark:hover:text-dark-text'
                  }`}
                >
                  Período
                </button>
              </div>
            </div>
            
            {/* Header do filtro */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => navigateYear('prev')}
                className="p-1 hover:bg-gray-100 dark:hover:bg-dark-surface rounded-lg transition-colors"
              >
                <span className="material-icons text-gray-600 dark:text-dark-muted">chevron_left</span>
              </button>
              
              <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text">
                {viewYear}
              </h3>
              
              <button
                onClick={() => navigateYear('next')}
                className="p-1 hover:bg-gray-100 dark:hover:bg-dark-surface rounded-lg transition-colors"
              >
                <span className="material-icons text-gray-600 dark:text-dark-muted">chevron_right</span>
              </button>
            </div>
            
            {/* Instruções para modo período */}
            {filterMode === 'range' && (
              <div className="mb-3 p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg transition-colors">
                <p className="text-xs text-blue-700 dark:text-blue-400">
                  {!isSelectingEnd 
                    ? 'Selecione o mês de início do período'
                    : 'Selecione o mês de fim do período'
                  }
                </p>
              </div>
            )}

            {/* Grid de meses */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {months.map((month, index) => {
                let buttonClass = 'py-2 px-1 rounded-lg transition-all hover:bg-gray-100 dark:hover:bg-dark-surface text-gray-700 dark:text-dark-text'
                
                if (filterMode === 'single') {
                  if (isSelectedMonth(index)) {
                    buttonClass = 'py-2 px-1 rounded-lg transition-all bg-blue-600 dark:bg-blue-600 text-white hover:bg-blue-700 dark:hover:bg-blue-700'
                  } else if (isCurrentMonth(index)) {
                    buttonClass = 'py-2 px-1 rounded-lg transition-all bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-200 dark:hover:bg-blue-900/50'
                  }
                } else {
                  // Modo período
                  if (isStartMonth(index) && isEndMonth(index)) {
                    // Mesmo mês para início e fim
                    buttonClass = 'py-2 px-1 rounded-lg transition-all bg-blue-600 text-white hover:bg-blue-700'
                  } else if (isStartMonth(index)) {
                    buttonClass = 'py-2 px-1 rounded-lg transition-all bg-blue-600 dark:bg-blue-600 text-white hover:bg-blue-700 dark:hover:bg-blue-700 rounded-r-none'
                  } else if (isEndMonth(index)) {
                    buttonClass = 'py-2 px-1 rounded-lg transition-all bg-blue-600 dark:bg-blue-600 text-white hover:bg-blue-700 dark:hover:bg-blue-700 rounded-l-none'
                  } else if (isSelectedMonth(index)) {
                    buttonClass = 'py-2 px-1 transition-all bg-blue-200 dark:bg-blue-800/50 text-blue-800 dark:text-blue-200 rounded-none'
                  } else if (isCurrentMonth(index)) {
                    buttonClass = 'py-2 px-1 rounded-lg transition-all bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-200 dark:hover:bg-blue-900/50'
                  }
                }
                
                return (
                  <button
                    key={index}
                    onClick={() => handleMonthClick(index)}
                    className={buttonClass}
                  >
                    {month.substring(0, 3)}
                  </button>
                )
              })}
            </div>

            {/* Footer com botões */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-dark-border transition-colors">
              <div className="flex space-x-2">
                <button
                  onClick={goToCurrentMonth}
                  className="px-3 py-1.5 text-sm bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-lg transition-colors"
                >
                  Mês Atual
                </button>
                
                {filterMode === 'range' && isSelectingEnd && (
                  <button
                    onClick={() => {
                      setIsSelectingEnd(false)
                      setDateRange(prev => ({ ...prev, end: prev.start }))
                    }}
                    className="px-3 py-1.5 text-sm bg-orange-50 dark:bg-orange-900/30 hover:bg-orange-100 dark:hover:bg-orange-900/50 text-orange-600 dark:text-orange-400 rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                )}
              </div>
              
              <button
                onClick={() => {
                  setIsFilterOpen(false)
                  setIsSelectingEnd(false)
                }}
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

export default MonthYearFilter