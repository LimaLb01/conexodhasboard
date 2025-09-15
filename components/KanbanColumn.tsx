import React from 'react';
import LeadCard, { Lead } from './LeadCard';

interface KanbanColumnProps {
  title: string;
  leads: Lead[];
  count: number;
  onLeadClick?: (lead: Lead) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  title,
  leads,
  count,
  onLeadClick
}) => {
  return (
    <div className="kanban-column flex-shrink-0 w-full md:w-1/5">
      <div className="bg-gray-100 dark:bg-dark-surface rounded-lg p-4 h-full min-h-[400px] transition-colors">
        <h3 className="text-lg font-semibold text-gray-700 dark:text-dark-text mb-4 flex justify-between items-center transition-colors">
          <span>{title}</span>
          <span className="text-sm font-normal bg-gray-200 dark:bg-dark-border text-gray-600 dark:text-dark-muted px-2 py-1 rounded-full transition-colors">
            {count}
          </span>
        </h3>
        <div className="space-y-4">
          {leads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              onClick={() => onLeadClick?.(lead)}
            />
          ))}
          {leads.length === 0 && (
            <div className="text-center text-gray-500 dark:text-dark-muted text-sm py-8 transition-colors">
              Nenhum lead nesta etapa
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KanbanColumn;
