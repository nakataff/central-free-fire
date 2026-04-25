'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/AppContext';
import { db } from '@/data/staticData';

export default function ComparePage() {
  const { getLogoFor, openTeamProfile } = useApp();
  const [playerA, setPlayerA] = useState('');
  const [playerB, setPlayerB] = useState('');

  const allPlayers = db.players.map(p => p.jogador).sort();

  const getTeam = (name: string) => db.players.find(p => p.jogador === name)?.equipe || '';

  return (
    <div>
      <h2>⚔️ Comparar 1v1</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 25, fontSize: '0.9em' }}>
        Compare estatísticas históricas entre dois jogadores.
      </p>

      {/* Seletores */}
      <div className="hist-selector-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 40px 1fr', gap: 15, alignItems: 'center', marginBottom: 30 }}>
        {/* Jogador A */}
        <div>
          <label style={{ color: 'var(--text-muted)', fontSize: '0.8em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 8 }}>
            Jogador 1
          </label>
          <select
            value={playerA}
            onChange={e => setPlayerA(e.target.value)}
            style={{ width: '100%', padding: '10px 14px', background: '#0d1220', border: '1px solid var(--border)', color: '#fff', borderRadius: 8, fontSize: '0.95em', outline: 'none' }}
          >
            <option value="">Selecione...</option>
            {allPlayers.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div style={{ textAlign: 'center', fontWeight: 900, fontSize: '1.2em', color: 'var(--accent)' }}>VS</div>

        {/* Jogador B */}
        <div>
          <label style={{ color: 'var(--text-muted)', fontSize: '0.8em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 8 }}>
            Jogador 2
          </label>
          <select
            value={playerB}
            onChange={e => setPlayerB(e.target.value)}
            style={{ width: '100%', padding: '10px 14px', background: '#0d1220', border: '1px solid var(--border)', color: '#fff', borderRadius: 8, fontSize: '0.95em', outline: 'none' }}
          >
            <option value="">Selecione...</option>
            {allPlayers.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      {/* Cards de comparação */}
      {playerA && playerB && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {[playerA, playerB].map(name => {
            const team = getTeam(name);
            return (
              <div key={name} style={{ background: 'var(--panel-bg)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 15 }}>
                  <div style={{
                    width: 50, height: 50, borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent), #0055ff)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 900, fontSize: '1.3em', color: '#fff',
                  }}>
                    {name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1.1em' }}>{name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3, cursor: 'pointer' }} onClick={() => openTeamProfile(team)}>
                      <img src={getLogoFor(team)} alt={team} style={{ width: 14, height: 14, objectFit: 'contain' }} onError={e => (e.currentTarget.src = '/escudo.webp')} />
                      <span style={{ fontSize: '0.8em', color: 'var(--accent)' }}>{team}</span>
                    </div>
                  </div>
                </div>

                <div style={{ color: 'var(--text-muted)', fontSize: '0.88em', textAlign: 'center', padding: '20px 0' }}>
                  Dados históricos de LBFF disponíveis após configurar as fontes de dados.
                </div>
              </div>
            );
          })}
        </div>
      )}

      {(!playerA || !playerB) && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 0' }}>
          Selecione dois jogadores para comparar suas estatísticas históricas.
        </div>
      )}
    </div>
  );
}
