'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '@/lib/AppContext';
import { db } from '@/data/staticData';

interface SearchResult {
  type: 'team' | 'player' | 'staff';
  name: string;
  sub: string;
  logo?: string;
}

export default function Navbar() {
  const {
    openSidebar,
    teamsDropOpen,
    toggleTeamsDropdown,
    closeTeamsDropdown,
    mobileSearchOpen,
    toggleMobileSearch,
    desktopSearchOpen,
    toggleDesktopSearch,
    navigate,
    openTeamProfile,
    openPlayerProfile,
    getLogoFor,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const teamsRef = useRef<HTMLDivElement>(null);

  // Fecha dropdown ao clicar fora
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (teamsRef.current && !teamsRef.current.contains(e.target as Node)) {
        closeTeamsDropdown();
      }
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [closeTeamsDropdown]);

  function handleSearch(q: string) {
    setSearchQuery(q);
    if (!q.trim()) { setSearchResults([]); return; }
    const lower = q.toLowerCase();
    const results: SearchResult[] = [];

    db.teams.forEach(t => {
      if (t.equipe.toLowerCase().includes(lower)) {
        results.push({ type: 'team', name: t.equipe, sub: `Grupo ${t.grupo}`, logo: getLogoFor(t.equipe) });
      }
    });

    db.players.forEach(p => {
      if (p.jogador.toLowerCase().includes(lower)) {
        results.push({ type: 'player', name: p.jogador, sub: p.equipe, logo: getLogoFor(p.equipe) });
      }
    });

    setSearchResults(results.slice(0, 8));
  }

  function selectResult(r: SearchResult) {
    setSearchQuery('');
    setSearchResults([]);
    if (r.type === 'team') openTeamProfile(r.name);
    else openPlayerProfile(r.name);
  }

  return (
    <nav role="navigation">
      {/* ===== DESKTOP NAV ===== */}
      <div className="nav-desktop">
        {/* Esquerda */}
        <div className="nav-desktop-left">
          <button className="nav-desktop-menu-btn" onClick={openSidebar}>☰</button>

          <div className="nav-teams-wrapper" ref={teamsRef}>
            <button className="nav-teams-btn" onClick={toggleTeamsDropdown}>
              EQUIPES ▼
            </button>
            <div className={`nav-teams-dropdown ${teamsDropOpen ? 'active' : ''}`}>
              <div className="nav-teams-grid">
                {db.teams.map(t => (
                  <button
                    key={t.equipe}
                    className="nav-team-logo-btn"
                    onClick={() => { closeTeamsDropdown(); openTeamProfile(t.equipe); }}
                    title={t.equipe}
                  >
                    <img src={getLogoFor(t.equipe)} alt={t.equipe} onError={e => (e.currentTarget.src = 'escudo.webp')} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Centro - Logo */}
        <div className="nav-desktop-logo" onClick={() => navigate('home')}>
          <img src="/central free fire.webp" alt="Central Free Fire" />
        </div>

        {/* Direita - Busca */}
        <div className="nav-desktop-right">
          <div className={`nav-search-wrapper-desktop ${desktopSearchOpen ? 'open' : ''}`}>
            <input
              type="text"
              placeholder="BUSCAR..."
              value={searchQuery}
              onChange={e => handleSearch(e.target.value)}
              autoComplete="off"
            />
            <button className="nav-search-toggle-btn" onClick={toggleDesktopSearch} aria-label="Buscar">
              <img src="/lupa.webp" className="nav-search-icon-desktop" alt="Buscar" />
            </button>
            {searchResults.length > 0 && (
              <div className="search-results-dropdown active">
                {searchResults.map((r, i) => (
                  <div key={i} className="search-result-item" onClick={() => selectResult(r)}>
                    {r.logo && <img src={r.logo} alt="" onError={e => (e.currentTarget.src = 'escudo.webp')} />}
                    <div>
                      <div className="search-result-name">{r.name}</div>
                      <div className="search-result-sub">{r.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ===== MOBILE NAV ===== */}
      <div className="nav-mobile">
        <div className="nav-mobile-bar">
          <button className="nav-mob-menu-btn" onClick={openSidebar}>☰</button>

          <div className="nav-mobile-tabs">
            {[
              { id: 'teams' as const, label: 'TABELA' },
              { id: 'players' as const, label: 'RANKING' },
              { id: 'teams-list' as const, label: 'EQUIPES' },
            ].map(tab => (
              <button
                key={tab.id}
                className="nav-mobile-tab"
                onClick={() => navigate(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="nav-mobile-right">
            <button className="nav-mobile-search-btn" onClick={toggleMobileSearch}>
              <img src="/lupa.webp" alt="Busca" />
            </button>
            <button className="nav-mobile-home-btn" onClick={() => navigate('home')}>
              <img src="/central free fire.webp" alt="Home" />
            </button>
          </div>
        </div>

        {mobileSearchOpen && (
          <div className="nav-mobile-search-bar active">
            <input
              type="text"
              placeholder="BUSCAR..."
              value={searchQuery}
              onChange={e => handleSearch(e.target.value)}
              autoComplete="off"
            />
            {searchResults.length > 0 && (
              <div className="search-results-dropdown active" style={{ position: 'static', width: '100%', marginTop: 8 }}>
                {searchResults.map((r, i) => (
                  <div key={i} className="search-result-item" onClick={() => selectResult(r)}>
                    {r.logo && <img src={r.logo} alt="" onError={e => (e.currentTarget.src = 'escudo.webp')} />}
                    <div>
                      <div className="search-result-name">{r.name}</div>
                      <div className="search-result-sub">{r.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
