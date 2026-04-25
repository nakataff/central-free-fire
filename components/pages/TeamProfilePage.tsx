'use client';

import React from 'react';
import { useApp } from '@/lib/AppContext';
import { db, titlesData, logos } from '@/data/staticData';

export default function TeamProfilePage() {
  const { currentTeamView, navigate, getLogoFor, openPlayerProfile } = useApp();

  if (!currentTeamView) {
    navigate('teams');
    return null;
  }

  const team = db.teams.find(t => t.equipe.toUpperCase() === currentTeamView.toUpperCase());
  const players = db.players.filter(
    p => p.equipe.toUpperCase() === currentTeamView.toUpperCase() && !p.isEx
  );
  const exPlayers = db.players.filter(
    p => p.equipe.toUpperCase() === currentTeamView.toUpperCase() && p.isEx
  );

  // Títulos da equipe
  const teamTitles = titlesData.coletivos.filter(
    t => t.team.toUpperCase() === currentTeamView.toUpperCase()
  );

  return (
    <div>
      <button className="btn-back" onClick={() => navigate('teams-list')}>
        ← Voltar para Equipes
      </button>

      {/* Header do perfil */}
      <div className="profile-header">
        <img
          src={getLogoFor(currentTeamView)}
          alt={currentTeamView}
          className="profile-logo"
          onError={e => (e.currentTarget.src = '/escudo.webp')}
        />
        <div>
          <h2 style={{ margin: '0 0 6px', fontSize: '1.6em' }}>{currentTeamView}</h2>
          {team && (
            <div style={{ color: 'var(--accent)', fontWeight: 700, marginBottom: 8 }}>
              Grupo {team.grupo}
            </div>
          )}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <div className="stat-box">
              <div className="stat-box-value">{team?.pontos ?? 0}</div>
              <div className="stat-box-label">Pontos</div>
            </div>
            <div className="stat-box">
              <div className="stat-box-value">{team?.booyah ?? 0}</div>
              <div className="stat-box-label">Booyahs</div>
            </div>
            <div className="stat-box">
              <div className="stat-box-value">{team?.abates ?? 0}</div>
              <div className="stat-box-label">Kills</div>
            </div>
          </div>
        </div>
      </div>

      {/* Elenco */}
      <div className="section-header">👥 Elenco Atual</div>
      {players.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>Nenhum jogador cadastrado.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 10, marginBottom: 30 }}>
          {players.map(p => (
            <div
              key={p.jogador}
              className="player-card"
              onClick={() => openPlayerProfile(p.jogador)}
            >
              <div
                style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: 'var(--border)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontWeight: 900, color: 'var(--accent)', flexShrink: 0,
                }}
              >
                {p.jogador[0]}
              </div>
              <div>
                <div style={{ fontWeight: 700 }}>{p.jogador}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Ex-jogadores */}
      {exPlayers.length > 0 && (
        <>
          <div className="section-header" style={{ marginTop: 10 }}>📦 Ex-jogadores</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 30 }}>
            {exPlayers.map(p => (
              <div
                key={p.jogador}
                onClick={() => openPlayerProfile(p.jogador)}
                style={{
                  background: 'var(--panel-bg)',
                  border: '1px solid var(--border)',
                  padding: '6px 14px',
                  borderRadius: 6,
                  fontSize: '0.85em',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  transition: '0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                {p.jogador}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Títulos */}
      {teamTitles.length > 0 && (
        <>
          <div className="section-header">🏆 Títulos</div>
          <div className="trophy-shelf">
            {teamTitles.map((t, i) => {
              const borderClass = t.type.toUpperCase().includes('MVP') ? 'border-mvp'
                : t.type.toUpperCase().includes('REVELAÇÃO') ? 'border-revelacao'
                : 'border-campeao';
              const img = t.event.includes('WB') ? '/wb.webp'
                : t.event.includes('LBFF') ? '/lbff.webp'
                : '/copaff.webp';
              return (
                <div key={i} className={`trophy-card ${borderClass}`}>
                  <img src={img} className="trophy-img" alt={t.event} onError={e => (e.currentTarget.style.display='none')} />
                  <div style={{ fontWeight: 'bold', fontSize: '0.75em', color: '#fff', textAlign: 'center' }}>{t.event}</div>
                  <div style={{ color: 'var(--accent)', fontSize: '0.65em', fontWeight: 'bold', textAlign: 'center' }}>{t.type}</div>
                  <div className="trophy-team">
                    <img src={getLogoFor(t.team)} alt={t.team} onError={e => (e.currentTarget.src='/escudo.webp')} />
                    {t.team}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
