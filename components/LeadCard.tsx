import React from 'react';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  value?: number;
  entryDate: string;
  status: 'novo' | 'negociacao' | 'proposta' | 'fechado' | 'perdido';
}

interface LeadCardProps {
  lead: Lead;
  onClick?: () => void;
}

const LeadCard: React.FC<LeadCardProps> = ({ lead, onClick }) => {
  const getBorderColor = (status: string) => {
    switch (status) {
      case 'novo': return 'border-blue-500';
      case 'negociacao': return 'border-yellow-500';
      case 'proposta': return 'border-purple-500';
      case 'fechado': return 'border-green-500';
      case 'perdido': return 'border-red-500';
      default: return 'border-gray-500';
    }
  };

  const getValueColor = (status: string) => {
    switch (status) {
      case 'fechado': return 'text-green-600';
      case 'perdido': return 'text-red-600';
      default: return 'text-green-600';
    }
  };

  return (
    <div 
      className={`bg-white p-4 rounded-lg shadow-sm border-l-4 ${getBorderColor(lead.status)} cursor-pointer hover:shadow-md transition-shadow`}
      onClick={onClick}
    >
      <p className="font-semibold text-gray-900">{lead.name}</p>
      <p className="text-sm text-gray-600">{lead.phone}</p>
      {lead.value && (
        <p className={`text-sm font-medium mt-2 ${getValueColor(lead.status)}`}>
          R$ {lead.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </p>
      )}
      <p className="text-xs text-gray-400 mt-1">Entrada: {lead.entryDate}</p>
    </div>
  );
};

export default LeadCard;
