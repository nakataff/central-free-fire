'use client';

import React from 'react';
import { useApp } from '@/lib/AppContext';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import HomePage from '@/components/pages/HomePage';
import TeamsPage from '@/components/pages/TeamsPage';
import PlayersPage from '@/components/pages/PlayersPage';
import TeamsListPage from '@/components/pages/TeamsListPage';
import SchedulePage from '@/components/pages/SchedulePage';
import HistoryPage from '@/components/pages/HistoryPage';
import MapsPage from '@/components/pages/MapsPage';
import ComparePage from '@/components/pages/ComparePage';
import OutrosTorneiosPage from '@/components/pages/OutrosTorneiosPage';
import OutrasEquipesPage from '@/components/pages/OutrasEquipesPage';
import TeamProfilePage from '@/components/pages/TeamProfilePage';
import PlayerProfilePage from '@/components/pages/PlayerProfilePage';
import SelectionPage from '@/components/pages/SelectionPage';
import RecordsPage from '@/components/pages/RecordsPage';

export default function MainApp() {
  const { currentPage } = useApp();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo
      </a>

      <Sidebar />
      <Navbar />

      <main id="main-content">
        <div className="container">
          <PageRenderer currentPage={currentPage} />
        </div>
      </main>
    </>
  );
}

function PageRenderer({ currentPage }: { currentPage: string }) {
  // Renderiza apenas a página ativa (equivalente ao .page.active do HTML original)
  const pages: Record<string, React.ReactNode> = {
    'home':               <HomePage />,
    'teams':              <TeamsPage />,
    'players':            <PlayersPage />,
    'teams-list':         <TeamsListPage />,
    'schedule':           <SchedulePage />,
    'history':            <HistoryPage />,
    'maps':               <MapsPage />,
    'compare':            <ComparePage />,
    'outros-torneios':    <OutrosTorneiosPage />,
    'outras-equipes':     <OutrasEquipesPage />,
    'team-profile':       <TeamProfilePage />,
    'player-profile':     <PlayerProfilePage />,
    'selection-wb':       <SelectionPage />,
    'records-ind':        <RecordsPage />,
  };

  return (
    <div style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
      {pages[currentPage] ?? <HomePage />}
    </div>
  );
}
