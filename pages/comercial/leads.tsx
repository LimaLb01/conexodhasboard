import { GetServerSideProps } from 'next';
import React, { useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import Layout from '../../components/Layout';
import KanbanColumn from '../../components/KanbanColumn';
import LeadsFilterBar from '../../components/LeadsFilterBar';
import { Lead } from '../../components/LeadCard';

interface LeadsData {
  leads: Lead[];
}

interface LeadsProps {
  initialData: LeadsData;
}

export default function Leads({ initialData }: LeadsProps) {
  const [leads, setLeads] = useState<Lead[]>(initialData.leads);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>(initialData.leads);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('Todos');
  const [selectedEntryDate, setSelectedEntryDate] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Agrupar leads por status
  const groupedLeads = useMemo(() => {
    const groups = {
      novo: filteredLeads.filter(lead => lead.status === 'novo'),
      negociacao: filteredLeads.filter(lead => lead.status === 'negociacao'),
      proposta: filteredLeads.filter(lead => lead.status === 'proposta'),
      fechado: filteredLeads.filter(lead => lead.status === 'fechado'),
      perdido: filteredLeads.filter(lead => lead.status === 'perdido'),
    };
    return groups;
  }, [filteredLeads]);

  // Função para filtrar leads
  const applyFilters = useCallback(() => {
    let filtered = [...leads];

    // Filtro por busca
    if (searchQuery.trim()) {
      filtered = filtered.filter(lead =>
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.phone.includes(searchQuery)
      );
    }

    // Filtro por status
    if (selectedStatus !== 'Todos') {
      filtered = filtered.filter(lead => lead.status === selectedStatus);
    }

    // Filtro por data específica de entrada
    if (selectedEntryDate) {
      filtered = filtered.filter(lead => lead.entryDate === selectedEntryDate);
    }

    setFilteredLeads(filtered);
  }, [leads, searchQuery, selectedStatus, selectedEntryDate]);

  // Aplicar filtros sempre que mudarem
  React.useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Simular loading quando aplicar filtros
  React.useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  const handleLeadClick = (lead: Lead) => {
    console.log('Lead clicado:', lead);
    // Aqui você pode abrir um modal ou navegar para uma página de detalhes
  };

  const handleAddNewLead = () => {
    console.log('Adicionar novo lead');
    // Aqui você pode abrir um modal para adicionar novo lead
  };

  const handleEntryDateFilter = (startDate: string, endDate: string) => {
    // Como estamos filtrando por dia específico, start e end serão iguais
    setSelectedEntryDate(startDate);
  };

  const handleClearDateFilter = () => {
    setSelectedEntryDate(null);
  };

  const columns = [
    { title: 'Novos', status: 'novo' as const, leads: groupedLeads.novo },
    { title: 'Em Negociação', status: 'negociacao' as const, leads: groupedLeads.negociacao },
    { title: 'Proposta Enviada', status: 'proposta' as const, leads: groupedLeads.proposta },
    { title: 'Fechados', status: 'fechado' as const, leads: groupedLeads.fechado },
    { title: 'Perdidos', status: 'perdido' as const, leads: groupedLeads.perdido },
  ];

  return (
    <Layout title="Dashboard Conexo - Leads WhatsApp">
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow flex flex-col">
          <div className="container mx-auto px-6 py-8">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <Link href="/comercial" className="flex items-center text-sm text-gray-500 dark:text-dark-muted hover:text-gray-700 dark:hover:text-dark-text mb-2 transition-colors">
                  <span className="material-icons text-base mr-1">arrow_back_ios</span>
                  Voltar para Comercial
                </Link>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text">Leads do WhatsApp</h2>
                <p className="text-gray-600 dark:text-dark-muted">Gerencie o fluxo de leads recebidos pelo WhatsApp.</p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  className="flex items-center bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors shadow-sm hover:shadow-md"
                  onClick={handleAddNewLead}
                >
                  <i className="fab fa-whatsapp mr-2"></i>
                  <span>Adicionar Novo Lead</span>
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <LeadsFilterBar
              onPeriodChange={handleEntryDateFilter}
              onStatusChange={setSelectedStatus}
              onSearchChange={setSearchQuery}
              onClearDateFilter={handleClearDateFilter}
              filteredCount={filteredLeads.length}
              totalCount={leads.length}
            />

            {/* Loading Overlay */}
            {isLoading && (
              <div className="relative">
                <div className="absolute inset-0 bg-white dark:bg-dark-card bg-opacity-75 dark:bg-opacity-90 flex items-center justify-center z-10 rounded-lg transition-colors">
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
                    <span className="text-sm text-gray-600 dark:text-dark-muted">Aplicando filtros...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Kanban Board */}
          <div className="flex-grow container mx-auto px-6 pb-8">
            <div className="flex space-x-6 overflow-x-auto pb-4">
              {columns.map((column) => (
                <KanbanColumn
                  key={column.status}
                  title={column.title}
                  leads={column.leads}
                  count={column.leads.length}
                  onLeadClick={handleLeadClick}
                />
              ))}
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  // Dados mockados baseados no HTML original
  const initialData: LeadsData = {
    leads: [
      // Novos
      {
        id: '1',
        name: 'João Silva',
        phone: '(11) 98765-4321',
        entryDate: '15/01/2025',
        status: 'novo'
      },
      {
        id: '2',
        name: 'Maria Oliveira',
        phone: '(21) 91234-5678',
        entryDate: '15/01/2025',
        status: 'novo'
      },
      {
        id: '3',
        name: 'Carlos Pereira',
        phone: '(31) 99999-8888',
        entryDate: '14/01/2025',
        status: 'novo'
      },
      // Em Negociação
      {
        id: '4',
        name: 'Ana Costa',
        phone: '(41) 98877-6655',
        value: 1500,
        entryDate: '12/01/2025',
        status: 'negociacao'
      },
      {
        id: '5',
        name: 'Pedro Martins',
        phone: '(51) 97766-5544',
        value: 3200,
        entryDate: '10/01/2025',
        status: 'negociacao'
      },
      // Proposta Enviada
      {
        id: '6',
        name: 'Juliana Souza',
        phone: '(61) 96655-4433',
        value: 5000,
        entryDate: '09/01/2025',
        status: 'proposta'
      },
      // Fechados
      {
        id: '7',
        name: 'Lucas Ferreira',
        phone: '(71) 95544-3322',
        value: 8750,
        entryDate: '05/01/2025',
        status: 'fechado'
      },
      // Perdidos
      {
        id: '8',
        name: 'Beatriz Almeida',
        phone: '(81) 94433-2211',
        value: 2100,
        entryDate: '08/01/2025',
        status: 'perdido'
      },
      {
        id: '9',
        name: 'Ricardo Lima',
        phone: '(91) 93322-1100',
        value: 4500,
        entryDate: '07/01/2025',
        status: 'perdido'
      }
    ]
  };

  return {
    props: {
      initialData,
    },
  };
};
