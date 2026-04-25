'use client';

import React from 'react';
import { titlesData } from '@/data/staticData';
import { useApp } from '@/lib/AppContext';

export default function HistoryPage() {
  const { getLogoFor, openTeamProfile, openPlayerProfile } = useApp();

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>🏆 Hall da Fama</h2>
      <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: 30, fontSize: '0.9em' }}>
        Todos os campeões e vencedores individuais do cenário competitivo de Free Fire.
      </p>

      {/* Títulos Coletivos */}
      <div className="section-header">🥇 Campeões por Torneio</div>
      <div className="table-container" style={{ marginBottom: 35 }}>
        <table>
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>Torneio</th>
              <th style={{ textAlign: 'left' }}>Campeão</th>
              <th className="hide-mobile" style={{ textAlign: 'left' }}>Jogadores</th>
            </tr>
          </thead>
          <tbody>
            {titlesData.coletivos
              .filter(t => t.type === 'Campeão')
              .map((title, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 700 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{
                        fontSize: '0.7em', fontWeight: 900,
                        background: 'rgba(255,215,0,0.15)', color: '#ffd700',
                        padding: '2px 8px', borderRadius: 4,
                      }}>
                        {title.event}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div
                      style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}
                      onClick={() => openTeamProfile(title.team)}
                    >
                      <img
                        src={getLogoFor(title.team)}
                        alt={title.team}
                        style={{ width: 24, height: 24, objectFit: 'contain' }}
                        onError={e => (e.currentTarget.src = '/escudo.webp')}
                      />
                      <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{title.team}</span>
                    </div>
                  </td>
                  <td className="hide-mobile">
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {title.players.map(p => (
                        <span
                          key={p}
                          onClick={() => openPlayerProfile(p)}
                          style={{
                            background: 'var(--panel-bg)',
                            border: '1px solid var(--border)',
                            padding: '3px 10px',
                            borderRadius: 12,
                            fontSize: '0.78em',
                            cursor: 'pointer',
                            transition: '0.2s',
                            color: '#ccc',
                          }}
                          onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                          onMouseLeave={e => (e.currentTarget.style.color = '#ccc')}
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Títulos Individuais */}
      <div className="section-header">⭐ Prêmios Individuais</div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>Torneio</th>
              <th style={{ textAlign: 'left' }}>Prêmio</th>
              <th style={{ textAlign: 'left' }}>Jogador</th>
              <th className="hide-mobile" style={{ textAlign: 'left' }}>Equipe</th>
            </tr>
          </thead>
          <tbody>
            {titlesData.individuais.map((title, i) => (
              <tr key={i}>
                <td style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>{title.event}</td>
                <td>
                  <span style={{
                    fontSize: '0.75em', fontWeight: 700,
                    padding: '3px 8px', borderRadius: 4,
                    background: title.type.includes('MVP') ? 'rgba(160,32,240,0.15)' : 'rgba(144,238,144,0.15)',
                    color: title.type.includes('MVP') ? '#a020f0' : '#90ee90',
                  }}>
                    {title.type}
                  </span>
                </td>
                <td>
                  <span
                    style={{ fontWeight: 700, cursor: 'pointer', color: '#fff' }}
                    onClick={() => openPlayerProfile(title.player)}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#fff')}
                  >
                    {title.player}
                  </span>
                </td>
                <td className="hide-mobile">
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}
                    onClick={() => openTeamProfile(title.team)}
                  >
                    <img
                      src={getLogoFor(title.team)}
                      alt={title.team}
                      style={{ width: 18, height: 18, objectFit: 'contain' }}
                      onError={e => (e.currentTarget.src = '/escudo.webp')}
                    />
                    <span style={{ fontSize: '0.88em', color: 'var(--text-muted)' }}>{title.team}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
