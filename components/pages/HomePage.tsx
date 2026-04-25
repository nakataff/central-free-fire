'use client';

import React, { useEffect, useState } from 'react';
import { useApp } from '@/lib/AppContext';
import LivesWidget from '@/components/ui/LivesWidget';
import { db } from '@/data/staticData';

export default function HomePage() {
  const { noticias, navigate, getLogoFor } = useApp();
  const mainNews = noticias.find(n => n.isMain) || noticias[0];
  const otherNews = noticias.filter(n => !n.isMain).slice(0, 3);

  // Classificação geral (top 6)
  const top6 = [...db.teams].slice(0, 6);

  return (
    <div>
      {/* Banner de notícia principal */}
      {mainNews && (
        <div className="news-hero" onClick={() => mainNews.url && window.open(mainNews.url, '_blank')}>
          <img
            src={mainNews.imagem}
            alt={mainNews.titulo}
            onError={e => (e.currentTarget.style.display = 'none')}
          />
          <div className="news-hero-overlay">
            <p className="news-hero-title">{mainNews.titulo}</p>
          </div>
        </div>
      )}

      {/* Grid 2 colunas: Lives + Top 6 */}
      <div className="home-grid-2">
        {/* Widget de Lives */}
        <div className="home-widget">
          <h3>📺 Transmissões ao Vivo</h3>
          <div className="home-widget-body" style={{ padding: '15px', alignItems: 'stretch' }}>
            <LivesWidget />
          </div>
        </div>

        {/* Top 6 Classificação */}
        <div className="home-widget">
          <h3>🏆 Top 6 — Classificação Geral</h3>
          <div className="home-widget-body" style={{ padding: 0 }}>
            <table style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th style={{ width: 40 }}>#</th>
                  <th style={{ textAlign: 'left' }}>Equipe</th>
                  <th>Pts</th>
                  <th className="hide-mobile">Kills</th>
                </tr>
              </thead>
              <tbody>
                {top6.map((team, i) => (
                  <tr
                    key={team.equipe}
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate('teams')}
                  >
                    <td style={{ color: i === 0 ? '#ffd700' : 'var(--text-muted)', fontWeight: 'bold' }}>
                      {i + 1}º
                    </td>
                    <td>
                      <div className="team-cell">
                        <img
                          className="team-logo hide-mobile"
                          src={getLogoFor(team.equipe)}
                          alt={team.equipe}
                          onError={e => (e.currentTarget.src = '/escudo.webp')}
                        />
                        <span className="full-name-desktop">{team.equipe}</span>
                        <span className="short-name-mobile">{team.equipe.split(' ')[0]}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--accent)', fontWeight: 'bold' }}>{team.pontos}</td>
                    <td className="hide-mobile">{team.abates}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              onClick={() => navigate('teams')}
              style={{
                marginTop: 12,
                background: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--accent)',
                padding: '8px 20px',
                borderRadius: 6,
                cursor: 'pointer',
                fontSize: '0.85em',
                fontWeight: 700,
                letterSpacing: 1,
                transition: '0.2s',
              }}
            >
              VER CLASSIFICAÇÃO COMPLETA →
            </button>
          </div>
        </div>
      </div>

      {/* Outras notícias */}
      {otherNews.length > 0 && (
        <>
          <h3 style={{ marginBottom: 15 }}>📰 Últimas Notícias</h3>
          <div className="old-news-grid">
            {otherNews.map((n, i) => (
              <div
                key={i}
                className="old-news-card"
                onClick={() => n.url && window.open(n.url, '_blank')}
              >
                <img src={n.imagem} alt={n.titulo} onError={e => (e.currentTarget.style.display = 'none')} />
                <div className="old-news-title">{n.titulo}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
