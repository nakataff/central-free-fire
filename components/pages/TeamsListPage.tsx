'use client';

import React from 'react';
import { useApp } from '@/lib/AppContext';
import { db } from '@/data/staticData';

export default function TeamsListPage() {
  const { openTeamProfile, getLogoFor } = useApp();
  const [search, setSearch] = React.useState('');

  const filtered = db.teams.filter(t =>
    t.equipe.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>Equipes</h2>
      <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: 25, fontSize: '0.9em' }}>
        Clique em uma equipe para ver o perfil completo.
      </p>

      <div className="filters" style={{ justifyContent: 'center', marginBottom: 25 }}>
        <input
          type="text"
          placeholder="🔍 Pesquisar equipe..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 350, width: '100%' }}
        />
      </div>

      <div className="teams-directory">
        {filtered.map(team => (
          <div
            key={team.equipe}
            className="team-dir-card"
            onClick={() => openTeamProfile(team.equipe)}
          >
            <img
              src={getLogoFor(team.equipe)}
              alt={team.equipe}
              onError={e => (e.currentTarget.src = '/escudo.webp')}
            />
            <div className="team-dir-name">{team.equipe}</div>
            <div style={{ fontSize: '0.7em', color: 'var(--accent)' }}>Grupo {team.grupo}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
