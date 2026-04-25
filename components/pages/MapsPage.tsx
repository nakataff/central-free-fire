'use client';

import React from 'react';
import { useApp } from '@/lib/AppContext';
import { db, shortNames } from '@/data/staticData';

// =============================================
// MAPS PAGE — Estatísticas Gerais
// =============================================
export function MapsPage() {
  const { openTeamProfile, getLogoFor } = useApp();

  return (
    <div>
      <h2>📊 Estatísticas Gerais</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 25, fontSize: '0.9em' }}>
        Médias e totais por equipe ao longo do campeonato.
      </p>

      {/* Tabela de Médias */}
      <h3 style={{ color: 'var(--accent)', borderBottom: '1px solid #333', paddingBottom: 10 }}>
        Médias por Equipe
      </h3>
      <div className="table-container" style={{ marginBottom: 30 }}>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th style={{ textAlign: 'left' }}>Equipe</th>
              <th>
                <span className="full-name-desktop">Pts Médios</span>
                <span className="short-name-mobile">PTS</span>
              </th>
              <th>
                <span className="full-name-desktop">K Médios</span>
                <span className="short-name-mobile">K</span>
              </th>
              <th className="hide-mobile">Pos. Média</th>
              <th className="hide-mobile">Quedas</th>
            </tr>
          </thead>
          <tbody>
            {db.teams.map((t, i) => (
              <tr key={t.equipe} style={{ cursor: 'pointer' }} onClick={() => openTeamProfile(t.equipe)}>
                <td style={{ color: 'var(--accent)', fontWeight: 'bold' }}>{i + 1}º</td>
                <td>
                  <div className="team-cell clickable">
                    <img src={getLogoFor(t.equipe)} alt={t.equipe} className="team-logo hide-mobile"
                      onError={e => (e.currentTarget.src = '/escudo.webp')} />
                    <span className="full-name-desktop">{t.equipe}</span>
                    <span className="short-name-mobile">{shortNames[t.equipe] || t.equipe}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--accent)', fontWeight: 'bold' }}>—</td>
                <td>—</td>
                <td className="hide-mobile" style={{ color: '#aaa' }}>—</td>
                <td className="hide-mobile">—</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontSize: '0.88em', marginTop: 20 }}>
        ℹ️ Os dados de estatísticas detalhadas são calculados a partir das quedas registradas na planilha.
        <br />Configure a URL da planilha em <code>data/staticData.ts</code> → <code>SHEETS_URLS</code>.
      </p>
    </div>
  );
}

export default MapsPage;
