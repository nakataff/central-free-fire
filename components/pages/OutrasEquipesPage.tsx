'use client';

import React, { useState } from 'react';
import { titlesData } from '@/data/staticData';
import { useApp } from '@/lib/AppContext';

// Equipes históricas (fora do campeonato principal)
const historicTeams = Array.from(
  new Set([
    ...titlesData.coletivos.map(t => t.team),
    ...titlesData.individuais.map(t => t.team),
  ])
).sort();

export default function OutrasEquipesPage() {
  const { getLogoFor, openTeamProfile } = useApp();
  const [search, setSearch] = useState('');

  const filtered = historicTeams.filter(t =>
    t.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: 10 }}>Outras Equipes</h2>
      <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: 30, fontSize: '0.9em' }}>
        Equipes históricas fora do campeonato principal. Clique para ver resultados e títulos.
      </p>

      <div className="filters" style={{ marginBottom: 25, justifyContent: 'center' }}>
        <input
          type="text"
          placeholder="🔍 Pesquisar equipe..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '10px 15px', borderRadius: 8, border: '1px solid var(--border)', background: '#0d1220', color: 'white', outline: 'none', width: '100%', maxWidth: 400, fontSize: '1em' }}
        />
      </div>

      <div className="teams-directory">
        {filtered.map(teamName => {
          const titles = titlesData.coletivos.filter(t => t.team === teamName && t.type === 'Campeão');
          return (
            <div
              key={teamName}
              className="team-dir-card"
              onClick={() => openTeamProfile(teamName)}
            >
              <img
                src={getLogoFor(teamName)}
                alt={teamName}
                style={{ width: 50, height: 50, objectFit: 'contain' }}
                onError={e => (e.currentTarget.src = '/escudo.webp')}
              />
              <div className="team-dir-name">{teamName}</div>
              {titles.length > 0 && (
                <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
                  {titles.slice(0, 3).map((t, i) => (
                    <span key={i} style={{
                      fontSize: '0.6em', padding: '1px 5px',
                      background: 'rgba(255,215,0,0.15)', color: '#ffd700',
                      borderRadius: 3, fontWeight: 700,
                    }}>
                      🏆
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 0' }}>
          Nenhuma equipe encontrada.
        </div>
      )}
    </div>
  );
}
