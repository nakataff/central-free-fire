'use client';

import React from 'react';
import { useApp } from '@/lib/AppContext';
import { db } from '@/data/staticData';

export default function PlayersPage() {
  const { openPlayerProfile, openTeamProfile, getLogoFor, playerPhotos } = useApp();

  return (
    <div>
      <h2>Ranking de Jogadores</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.9em' }}>
        Clique em um jogador para ver o perfil completo com estatísticas e histórico.
      </p>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th style={{ width: 50 }}>#</th>
              <th style={{ textAlign: 'left' }}>
                <span className="full-name-desktop">Jogador</span>
                <span className="short-name-mobile">J</span>
              </th>
              <th style={{ textAlign: 'left' }}>
                <span className="full-name-desktop">Equipe</span>
                <span className="short-name-mobile">E</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {db.players
              .filter(p => !p.isEx)
              .map((player, i) => {
                const avatar = playerPhotos[player.jogador];
                return (
                  <tr key={player.jogador}>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.9em' }}>{i + 1}</td>
                    <td>
                      <div
                        className="team-cell clickable"
                        onClick={() => openPlayerProfile(player.jogador)}
                        style={{ cursor: 'pointer' }}
                      >
                        {avatar ? (
                          <img
                            src={avatar}
                            alt={player.jogador}
                            className="hide-mobile"
                            style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }}
                            onError={e => (e.currentTarget.style.display = 'none')}
                          />
                        ) : (
                          <div
                            className="hide-mobile"
                            style={{
                              width: 28, height: 28, borderRadius: '50%',
                              background: 'var(--border)', display: 'flex',
                              alignItems: 'center', justifyContent: 'center',
                              fontSize: '0.75em', color: 'var(--text-muted)', flexShrink: 0,
                            }}
                          >
                            {player.jogador[0]}
                          </div>
                        )}
                        <span style={{ fontWeight: 600 }}>{player.jogador}</span>
                      </div>
                    </td>
                    <td>
                      <div
                        className="team-cell clickable"
                        onClick={() => openTeamProfile(player.equipe)}
                        style={{ cursor: 'pointer' }}
                      >
                        <img
                          src={getLogoFor(player.equipe)}
                          alt={player.equipe}
                          className="team-logo hide-mobile"
                          onError={e => (e.currentTarget.src = '/escudo.webp')}
                        />
                        <span className="full-name-desktop" style={{ fontSize: '0.9em' }}>{player.equipe}</span>
                        <span className="short-name-mobile" style={{ fontSize: '0.9em' }}>{player.equipe.split(' ')[0]}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
