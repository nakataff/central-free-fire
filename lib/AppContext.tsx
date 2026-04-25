'use client';

import React, { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';
import { db, logos, SHEETS_URLS } from '@/data/staticData';

// =============================================
// TIPOS
// =============================================
export type PageId =
  | 'home' | 'teams' | 'players' | 'teams-list' | 'schedule'
  | 'selection-wb' | 'records-ind' | 'maps' | 'compare'
  | 'history' | 'outros-torneios' | 'outras-equipes'
  | 'team-profile' | 'player-profile' | 'staff-profile' | 'outras-equipes-profile';

export interface LiveData {
  id: string;
  titulo: string;
  canal: string;
  url: string;
  categoria: string;
  ativo: boolean;
  data_hora: string;
  duracao: number;
  status?: 'ativo' | 'agendado' | 'offline';
  timeStr?: string;
}

export interface Noticia {
  titulo: string;
  imagem: string;
  url: string;
  isMain?: boolean;
}

interface AppState {
  currentPage: PageId;
  sidebarOpen: boolean;
  teamsDropOpen: boolean;
  mobileSearchOpen: boolean;
  desktopSearchOpen: boolean;
  searchQuery: string;
  lives: LiveData[];
  noticias: Noticia[];
  playerPhotos: Record<string, string>;
  staffPhotos: Record<string, string>;
  dbSocials: Record<string, string>;
  currentTeamView: string | null;
  currentPlayerView: string | null;
  currentStaffView: string | null;
  dynamicLogos: Record<string, string>;
}

interface AppActions {
  navigate: (page: PageId) => void;
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleTeamsDropdown: () => void;
  closeTeamsDropdown: () => void;
  toggleMobileSearch: () => void;
  toggleDesktopSearch: () => void;
  setSearchQuery: (q: string) => void;
  openTeamProfile: (name: string) => void;
  openPlayerProfile: (name: string) => void;
  openStaffProfile: (name: string) => void;
  getLogoFor: (teamName: string) => string;
}

const AppContext = createContext<(AppState & AppActions) | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [teamsDropOpen, setTeamsDropOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [lives, setLives] = useState<LiveData[]>([]);
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [playerPhotos, setPlayerPhotos] = useState<Record<string, string>>({});
  const [staffPhotos, setStaffPhotos] = useState<Record<string, string>>({});
  const [dbSocials, setDbSocials] = useState<Record<string, string>>({});
  const [currentTeamView, setCurrentTeamView] = useState<string | null>(null);
  const [currentPlayerView, setCurrentPlayerView] = useState<string | null>(null);
  const [currentStaffView, setCurrentStaffView] = useState<string | null>(null);
  const [dynamicLogos, setDynamicLogos] = useState<Record<string, string>>({});

  // Carrega lives da planilha
  useEffect(() => {
    async function loadLives() {
      try {
        const res = await fetch(`${SHEETS_URLS.LIVES}&nocache=${Date.now()}`);
        const text = await res.text();
        const lines = text.split('\n').slice(1);
        const parsed: LiveData[] = lines.map((line, i) => {
          const d = line.split('\t');
          return {
            id: `live-${i}`,
            titulo: d[0]?.trim().replace(/\r/g, '') || '',
            canal: d[1]?.trim().replace(/\r/g, '') || '',
            url: d[2]?.trim().replace(/\r/g, '') || '',
            categoria: d[3]?.trim().replace(/\r/g, '').toLowerCase() || 'recomendada',
            ativo: d[4]?.trim().toLowerCase().includes('true') || false,
            data_hora: d[5]?.trim().replace(/\r/g, '') || '',
            duracao: parseFloat(d[6]?.trim().replace(/\r/g, '') || '0') || 0,
          };
        }).filter(l => l.titulo && l.titulo.length > 2);
        setLives(parsed);
      } catch (e) {
        console.error('[loadLives]', e);
      }
    }
    loadLives();
  }, []);

  // Carrega notícias
  useEffect(() => {
    async function loadNoticias() {
      try {
        const res = await fetch(`${SHEETS_URLS.NOTICIAS}&nocache=${Date.now()}`);
        const text = await res.text();
        const lines = text.split('\n').slice(1);
        const parsed: Noticia[] = lines.map((line, i) => {
          const d = line.split('\t');
          return {
            titulo: d[0]?.trim().replace(/\r/g, '') || '',
            imagem: d[1]?.trim().replace(/\r/g, '') || '',
            url: d[2]?.trim().replace(/\r/g, '') || '#',
            isMain: i === 0,
          };
        }).filter(n => n.titulo && n.imagem);
        setNoticias(parsed);
      } catch (e) {
        console.error('[loadNoticias]', e);
      }
    }
    loadNoticias();
  }, []);

  // Carrega fotos
  useEffect(() => {
    async function loadPhotos() {
      try {
        const res = await fetch(`${SHEETS_URLS.FOTOS}&nocache=${Date.now()}`);
        const text = await res.text();
        const lines = text.split('\n').slice(1);
        const newPlayers: Record<string, string> = {};
        const newStaff: Record<string, string> = {};
        lines.forEach(line => {
          const d = line.split('\t');
          const nome = d[0]?.trim().replace(/\r/g, '');
          const url = d[1]?.trim().replace(/\r/g, '');
          const tipo = d[2]?.trim().replace(/\r/g, '').toLowerCase();
          if (nome && url) {
            if (tipo === 'staff') newStaff[nome] = url;
            else newPlayers[nome] = url;
          }
        });
        setPlayerPhotos(newPlayers);
        setStaffPhotos(newStaff);
      } catch (e) {
        console.error('[loadPhotos]', e);
      }
    }
    loadPhotos();
  }, []);

  // Carrega redes sociais
  useEffect(() => {
    async function loadSocials() {
      try {
        const res = await fetch(`${SHEETS_URLS.SOCIAIS}&nocache=${Date.now()}`);
        const text = await res.text();
        const lines = text.split('\n').slice(1);
        const socials: Record<string, string> = {};
        lines.forEach(line => {
          const d = line.split('\t');
          const nome = d[0]?.trim().replace(/\r/g, '');
          const insta = d[1]?.trim().replace(/\r/g, '');
          if (nome && insta) socials[nome] = insta;
        });
        setDbSocials(socials);
      } catch (e) {
        console.error('[loadSocials]', e);
      }
    }
    loadSocials();
  }, []);

  function getLogoFor(teamName: string): string {
    return dynamicLogos[teamName] || logos[teamName] || 'escudo.webp';
  }

  function navigate(page: PageId) {
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
    setCurrentPage(page);
    setSidebarOpen(false);
  }

  function openTeamProfile(name: string) {
    setCurrentTeamView(name);
    navigate('team-profile');
  }

  function openPlayerProfile(name: string) {
    setCurrentPlayerView(name);
    navigate('player-profile');
  }

  function openStaffProfile(name: string) {
    setCurrentStaffView(name);
    navigate('staff-profile');
  }

  const value: AppState & AppActions = {
    currentPage,
    sidebarOpen,
    teamsDropOpen,
    mobileSearchOpen,
    desktopSearchOpen,
    searchQuery,
    lives,
    noticias,
    playerPhotos,
    staffPhotos,
    dbSocials,
    currentTeamView,
    currentPlayerView,
    currentStaffView,
    dynamicLogos,
    navigate,
    openSidebar: () => setSidebarOpen(true),
    closeSidebar: () => setSidebarOpen(false),
    toggleTeamsDropdown: () => setTeamsDropOpen(p => !p),
    closeTeamsDropdown: () => setTeamsDropOpen(false),
    toggleMobileSearch: () => setMobileSearchOpen(p => !p),
    toggleDesktopSearch: () => setDesktopSearchOpen(p => !p),
    setSearchQuery,
    openTeamProfile,
    openPlayerProfile,
    openStaffProfile,
    getLogoFor,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
