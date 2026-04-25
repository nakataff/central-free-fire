'use client';

import React from 'react';
import { useApp, PageId } from '@/lib/AppContext';

const menuItems: { section: string; items: { id: PageId; label: string }[] }[] = [
  {
    section: 'PRINCIPAL',
    items: [
      { id: 'home', label: 'INÍCIO' },
      { id: 'teams', label: 'TABELA (CLASSIFICAÇÃO)' },
      { id: 'players', label: 'RANKING MVP' },
      { id: 'teams-list', label: 'EQUIPES' },
      { id: 'schedule', label: 'DATAS' },
    ],
  },
  {
    section: 'ESTATÍSTICAS',
    items: [
      { id: 'selection-wb', label: 'SELEÇÃO DA SEMANA' },
      { id: 'records-ind', label: 'RECORDES' },
      { id: 'maps', label: 'ESTATÍSTICAS GERAIS' },
      { id: 'compare', label: 'COMPARAR 1V1' },
    ],
  },
  {
    section: 'HISTÓRICO',
    items: [
      { id: 'history', label: 'HALL DA FAMA' },
      { id: 'outros-torneios', label: 'OUTROS TORNEIOS' },
      { id: 'outras-equipes', label: 'OUTRAS EQUIPES' },
    ],
  },
];

export default function Sidebar() {
  const { sidebarOpen, closeSidebar, navigate, currentPage } = useApp();

  return (
    <>
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={closeSidebar}
      />

      {/* Panel */}
      <div className={`sidebar-panel ${sidebarOpen ? 'active' : ''}`}>
        <div className="sidebar-header">
          <span>MENU</span>
          <button className="sidebar-close" onClick={closeSidebar}>✕</button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((section, si) => (
            <React.Fragment key={si}>
              {si > 0 && <div className="sidebar-divider" />}
              <div className="sidebar-category">{section.section}</div>
              {section.items.map(item => (
                <button
                  key={item.id}
                  className={currentPage === item.id ? 'active' : ''}
                  onClick={() => navigate(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </React.Fragment>
          ))}
        </nav>
      </div>
    </>
  );
}
