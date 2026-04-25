'use client';

import React from 'react';
import { useApp } from '@/lib/AppContext';
import { db, titlesData } from '@/data/staticData';

export default function PlayerProfilePage() {
  const {
    currentPlayerView, navigate, getLogoFor,
    openTeamProfile, playerPhotos, dbSocials,
  } = useApp();

  if (!currentPlayerView) {
    navigate('players');
    return null;
  }

  const player = db.players.find(
    p => p.jogador.toLowerCase() === currentPlayerView.toLowerCase()
  );

  const photo = playerPhotos[currentPlayerView];
  const instagram = dbSocials[currentPlayerView];

  // Títulos individuais
  const indTitles = titlesData.individuais.filter(
    t => t.player?.toLowerCase() === currentPlayerView.toLowerCase()
  );

  // Títulos coletivos (como jogador)
  const colTitles = titlesData.coletivos.filter(
    t => t.players?.some(p => p.toLowerCase() === currentPlayerView.toLowerCase())
  );

  const allTitles = [...indTitles.map(t => ({ ...t, role: 'ind' })), ...colTitles.map(t => ({ ...t, role: 'col' }))];

  return (
    <div>
      <button className="btn-back" onClick={() => navigate('players')}>
        ← Voltar para Jogadores
      </button>

      {/* Header */}
      <div className="profile-header">
        {photo ? (
          <img
            src={photo}
            alt={currentPlayerView}
            className="profile-avatar"
            style={{ width: 80, height: 80 }}
            onError={e => (e.currentTarget.style.display = 'none')}
          />
        ) : (
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent), #0055ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2em', fontWeight: 900, color: '#fff', flexShrink: 0,
          }}>
            {currentPlayerView[0]}
          </div>
        )}
        <div>
          <h2 style={{ margin: '0 0 6px', fontSize: '1.6em' }}>{currentPlayerView}</h2>
          {player && (
            <div
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                cursor: 'pointer', color: 'var(--accent)', fontWeight: 700,
              }}
              onClick={() => openTeamProfile(player.equipe)}
            >
              <img
                src={getLogoFor(player.equipe)}
                alt={player.equipe}
                style={{ width: 20, height: 20, objectFit: 'contain' }}
                onError={e => (e.currentTarget.src = '/escudo.webp')}
              />
              {player.equipe}
              {player.isEx && (
                <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.85em' }}>(ex)</span>
              )}
            </div>
          )}
          {instagram && (
            <a
              href={`https://instagram.com/${instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                marginTop: 8, color: '#e1306c', fontSize: '0.85em',
                textDecoration: 'none', fontWeight: 600,
              }}
            >
              📷 @{instagram}
            </a>
          )}
        </div>
      </div>

      {/* Resumo de títulos */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 25, flexWrap: 'wrap' }}>
        <div className="stat-box">
          <div className="stat-box-value">{colTitles.length}</div>
          <div className="stat-box-label">Títulos Coletivos</div>
        </div>
        <div className="stat-box">
          <div className="stat-box-value">{indTitles.length}</div>
          <div className="stat-box-label">Títulos Individuais</div>
        </div>
      </div>

      {/* Troféus */}
      {allTitles.length > 0 && (
        <>
          <div className="section-header">🏆 Títulos</div>
          <div className="trophy-shelf" style={{ marginBottom: 30 }}>
            {allTitles.map((t, i) => {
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
                  <div style={{ fontSize: '0.55em', color: '#aaa', marginTop: 2 }}>
                    {t.role === 'col' ? '(COMO JOGADOR)' : ''}
                  </div>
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

      {allTitles.length === 0 && (
        <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '30px 0' }}>
          Nenhum título oficial registrado.
        </div>
      )}
    </div>
  );
}
