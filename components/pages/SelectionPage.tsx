'use client';

import React from 'react';
import { useApp } from '@/lib/AppContext';
import { db } from '@/data/staticData';

export default function SelectionPage() {
  const { openPlayerProfile, openTeamProfile, getLogoFor, playerPhotos } = useApp();

  // Placeholder: mostra os jogadores com mais destaque
  const featured = db.players.filter(p => !p.isEx).slice(0, 5);

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>⭐ Seleção da Semana</h2>
      <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: 30, fontSize: '0.9em' }}>
        Os melhores jogadores da última rodada do campeonato.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 15 }}>
        {featured.map((player, i) => {
          const photo = playerPhotos[player.jogador];
          return (
            <div
              key={player.jogador}
              style={{
                background: 'var(--panel-bg)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: 20,
                cursor: 'pointer',
                textAlign: 'center',
                transition: '0.2s',
              }}
              onClick={() => openPlayerProfile(player.jogador)}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--accent)';
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLDivElement).style.transform = 'none';
              }}
            >
              {i === 0 && (
                <div style={{ fontSize: '0.7em', fontWeight: 900, color: '#ffd700', letterSpacing: 1, marginBottom: 8 }}>
                  ⭐ MVP DA SEMANA
                </div>
              )}
              {photo ? (
                <img
                  src={photo}
                  alt={player.jogador}
                  style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border)', marginBottom: 10 }}
                  onError={e => (e.currentTarget.style.display = 'none')}
                />
              ) : (
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--accent), #0055ff)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 900, fontSize: '1.5em', color: '#fff',
                  margin: '0 auto 10px',
                }}>
                  {player.jogador[0]}
                </div>
              )}
              <div style={{ fontWeight: 800, marginBottom: 4 }}>{player.jogador}</div>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'center', cursor: 'pointer' }}
                onClick={e => { e.stopPropagation(); openTeamProfile(player.equipe); }}
              >
                <img src={getLogoFor(player.equipe)} alt={player.equipe} style={{ width: 14, height: 14, objectFit: 'contain' }} onError={e => (e.currentTarget.src='/escudo.webp')} />
                <span style={{ fontSize: '0.75em', color: 'var(--accent)' }}>{player.equipe}</span>
              </div>
            </div>
          );
        })}
      </div>

      <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: 30, fontSize: '0.85em' }}>
        ℹ️ A seleção é atualizada automaticamente com base nos dados de cada rodada.
      </p>
    </div>
  );
}
