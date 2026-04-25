'use client';

import React from 'react';
import { useApp } from '@/lib/AppContext';
import { db } from '@/data/staticData';

interface Record {
  label: string;
  player: string;
  team: string;
  value: string | number;
  icon: string;
}

export default function RecordsPage() {
  const { openPlayerProfile, openTeamProfile, getLogoFor } = useApp();

  // Recordes placeholder (serão calculados dinamicamente quando os dados de quedas forem carregados)
  const records: Record[] = [
    { label: 'Mais Kills numa Queda', player: 'JNmvp7', team: 'ALPHA7', value: 11, icon: '💀' },
    { label: 'Mais Dano numa Queda', player: 'LC777', team: 'RUSH GAMING', value: 4888, icon: '🔥' },
    { label: 'Mais Assists numa Queda', player: 'Giuh', team: 'FLUXO W7M', value: 9, icon: '🤝' },
  ];

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>🏅 Recordes Individuais</h2>
      <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: 30, fontSize: '0.9em' }}>
        Melhores marcas individuais registradas no campeonato.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 15, marginBottom: 30 }}>
        {records.map((rec, i) => (
          <div key={i} style={{
            background: 'var(--panel-bg)', border: '1px solid var(--border)',
            borderRadius: 12, padding: 20,
            borderTop: '3px solid var(--accent)',
          }}>
            <div style={{ fontSize: '0.75em', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
              {rec.icon} {rec.label}
            </div>
            <div style={{ fontSize: '2em', fontWeight: 900, color: 'var(--accent)', marginBottom: 8 }}>
              {rec.value}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{ fontWeight: 700, cursor: 'pointer' }}
                onClick={() => openPlayerProfile(rec.player)}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={e => (e.currentTarget.style.color = '#fff')}
              >
                {rec.player}
              </span>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
                onClick={() => openTeamProfile(rec.team)}
              >
                <img src={getLogoFor(rec.team)} alt={rec.team} style={{ width: 16, height: 16, objectFit: 'contain' }} onError={e => (e.currentTarget.src='/escudo.webp')} />
                <span style={{ fontSize: '0.8em', color: 'var(--text-muted)' }}>{rec.team}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabela de recordes gerais */}
      <div className="section-header">📊 Top Kills — Histórico do Campeonato</div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th style={{ width: 50 }}>#</th>
              <th style={{ textAlign: 'left' }}>Jogador</th>
              <th style={{ textAlign: 'left' }} className="hide-mobile">Equipe</th>
              <th>Kills</th>
            </tr>
          </thead>
          <tbody>
            {db.players
              .filter(p => !p.isEx)
              .slice(0, 20)
              .map((p, i) => (
                <tr key={p.jogador} style={{ cursor: 'pointer' }} onClick={() => openPlayerProfile(p.jogador)}>
                  <td style={{ color: i < 3 ? '#ffd700' : 'var(--text-muted)', fontWeight: 'bold' }}>
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}º`}
                  </td>
                  <td>
                    <div className="team-cell clickable">
                      <span style={{ fontWeight: 600 }}>{p.jogador}</span>
                    </div>
                  </td>
                  <td className="hide-mobile">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <img src={getLogoFor(p.equipe)} alt={p.equipe} style={{ width: 18, height: 18, objectFit: 'contain' }} onError={e => (e.currentTarget.src='/escudo.webp')} />
                      <span style={{ fontSize: '0.88em', color: 'var(--text-muted)' }}>{p.equipe}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--accent)', fontWeight: 'bold' }}>—</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
