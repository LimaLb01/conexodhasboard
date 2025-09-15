import React, { useState } from 'react';
import CompactCalendar from './CompactCalendar';

interface LeadsFilterBarProps {
  onPeriodChange?: (startDate: string, endDate: string) => void;
  onStatusChange?: (status: string) => void;
  onSearchChange?: (query: string) => void;
  onClearDateFilter?: () => void;
  filteredCount?: number;
  totalCount?: number;
}

const LeadsFilterBar: React.FC<LeadsFilterBarProps> = ({
  onPeriodChange,
  onStatusChange,
  onSearchChange,
  onClearDateFilter,
  filteredCount,
  totalCount
}) => {
  const [selectedStatus, setSelectedStatus] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [hasDateFilter, setHasDateFilter] = useState(false);
  const [selectedDateText, setSelectedDateText] = useState('');

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const status = e.target.value;
    setSelectedStatus(status);
    onStatusChange?.(status);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearchChange?.(query);
  };

  const handleDateChange = (selectedDate: { day: number; month: number; year: number }) => {
    const formattedDate = `${selectedDate.day.toString().padStart(2, '0')}/${selectedDate.month.toString().padStart(2, '0')}/${selectedDate.year}`;
    setSelectedDateText(formattedDate);
    setHasDateFilter(true);
    // Usar a mesma data como início e fim para filtrar apenas esse dia específico
    onPeriodChange?.(formattedDate, formattedDate);
  };

  const handleClearDateFilter = () => {
    setHasDateFilter(false);
    setSelectedDateText('');
    onClearDateFilter?.();
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg p-4 shadow-sm dark:shadow-lg mb-6 border border-gray-200 dark:border-dark-border transition-colors">
      <div className="flex items-center space-x-4 flex-wrap">
        {/* Período de entrada com CompactCalendar */}
        <div className="flex items-center space-x-2 mb-2 md:mb-0">
          <label className="text-sm font-medium text-gray-700 dark:text-dark-text">Período de entrada:</label>
          <div className="flex items-center space-x-2">
            <CompactCalendar onDateChange={handleDateChange} />
            {hasDateFilter && (
              <>
                <span className="text-sm text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded font-medium transition-colors">
                  {selectedDateText}
                </span>
                <button
                  onClick={handleClearDateFilter}
                  className="text-sm text-gray-500 dark:text-dark-muted hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center"
                  title="Limpar filtro de data"
                >
                  <span className="material-icons text-sm text-gray-500 dark:text-dark-muted">close</span>
                  <span className="ml-1">Ver todos</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex items-center space-x-2 mb-2 md:mb-0">
          <label className="text-sm font-medium text-gray-700 dark:text-dark-text" htmlFor="status">
            Status:
          </label>
          <select
            className="rounded-md border-gray-300 dark:border-dark-border bg-white dark:bg-dark-surface text-gray-900 dark:text-dark-text shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm transition-colors"
            id="status"
            value={selectedStatus}
            onChange={handleStatusChange}
          >
            <option value="Todos">Todos</option>
            <option value="novo">Novos</option>
            <option value="negociacao">Em Negociação</option>
            <option value="proposta">Proposta Enviada</option>
            <option value="fechado">Fechados</option>
            <option value="perdido">Perdidos</option>
          </select>
        </div>


        {/* Search */}
        <div className="flex-grow flex justify-end items-center space-x-4">
          <div className="relative w-full max-w-xs">
            <input
              className="w-full rounded-md border-gray-300 dark:border-dark-border bg-white dark:bg-dark-surface text-gray-900 dark:text-dark-text shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm pl-10 transition-colors"
              placeholder="Buscar por lead..."
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-dark-muted transition-colors">
              search
            </span>
          </div>
          
          {/* Contador de leads */}
          {filteredCount !== undefined && totalCount !== undefined && (
            <div className="text-sm text-gray-600 dark:text-dark-muted whitespace-nowrap transition-colors">
              {filteredCount === totalCount ? (
                <span className="font-medium text-gray-900 dark:text-dark-text">{totalCount} leads</span>
              ) : (
                <span>
                  <span className="font-medium text-blue-600 dark:text-blue-400">{filteredCount}</span>
                  <span className="text-gray-500 dark:text-dark-muted"> de {totalCount} leads</span>
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadsFilterBar;
