'use client';

import React from 'react';
import { useApp } from '@/lib/AppContext';
import { db, shortNames } from '@/data/staticData';

export default function TeamsPage() {
  const { openTeamProfile, getLogoFor } = useApp();

  const groups = ['A', 'B', 'C', 'D'];

  return (
    <div>
      <h2>Classificação Geral</h2>

      {/* Tabela Geral */}
      <div className="table-container" style={{ marginBottom: 30 }}>
        <table>
          <thead>
            <tr>
              <th style={{ width: 50 }}>#</th>
              <th style={{ textAlign: 'left' }}>
                <span className="full-name-desktop">Equipe</span>
                <span className="short-name-mobile">E</span>
              </th>
              <th>
                <span className="full-name-desktop">Grupo</span>
                <span className="short-name-mobile">G</span>
              </th>
              <th>
                <span className="full-name-desktop">Pontos</span>
                <span className="short-name-mobile">PTS</span>
              </th>
              <th>
                <span className="full-name-desktop">Booyah</span>
                <span className="short-name-mobile">B</span>
              </th>
              <th>
                <span className="full-name-desktop">Kills</span>
                <span className="short-name-mobile">K</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {db.teams.map((team, i) => (
              <tr
                key={team.equipe}
                style={{ cursor: 'pointer' }}
                onClick={() => openTeamProfile(team.equipe)}
              >
                <td style={{
                  color: i === 0 ? '#ffd700' : 'var(--text-muted)',
                  fontWeight: 'bold',
                  fontSize: i === 0 ? '1.1em' : '1em',
                }}>
                  {i + 1}º
                </td>
                <td>
                  <div className="team-cell clickable">
                    <img
                      src={getLogoFor(team.equipe)}
                      alt={team.equipe}
                      className="team-logo hide-mobile"
                      onError={e => (e.currentTarget.src = '/escudo.webp')}
                    />
                    <span className="full-name-desktop">{team.equipe}</span>
                    <span className="short-name-mobile">{shortNames[team.equipe] || team.equipe}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--accent)' }}>Gr. {team.grupo}</td>
                <td style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.05em' }}>
                  {team.pontos}
                </td>
                <td>{team.booyah}</td>
                <td>{team.abates}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tabelas por Grupo */}
      <h3>Classificação por Grupo</h3>
      <div className="groups-grid">
        {groups.map(g => {
          const groupTeams = db.teams.filter(t => t.grupo === g);
          return (
            <div key={g} className="group-card">
              <div className="group-card-header">Grupo {g}</div>
              <table>
                <thead>
                  <tr>
                    <th style={{ width: 35 }}>#</th>
                    <th style={{ textAlign: 'left' }}>Equipe</th>
                    <th>Pts</th>
                    <th className="hide-mobile">K</th>
                  </tr>
                </thead>
                <tbody>
                  {groupTeams.map((team, i) => (
                    <tr
                      key={team.equipe}
                      style={{ cursor: 'pointer' }}
                      onClick={() => openTeamProfile(team.equipe)}
                    >
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.9em' }}>{i + 1}º</td>
                      <td>
                        <div className="team-cell clickable">
                          <img
                            src={getLogoFor(team.equipe)}
                            alt={team.equipe}
                            className="team-logo hide-mobile"
                            onError={e => (e.currentTarget.src = '/escudo.webp')}
                            style={{ width: 22, height: 22 }}
                          />
                          <span style={{ fontSize: '0.88em' }}>
                            {shortNames[team.equipe] || team.equipe}
                          </span>
                        </div>
                      </td>
                      <td style={{ color: 'var(--accent)', fontWeight: 'bold' }}>{team.pontos}</td>
                      <td className="hide-mobile" style={{ color: 'var(--text-muted)' }}>{team.abates}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </div>
  );
}
