'use client';

import React, { useState } from 'react';
import { titlesData } from '@/data/staticData';
import { useApp } from '@/lib/AppContext';

// Lista de torneios derivada dos títulos
const torneios = Array.from(new Set([
  ...titlesData.coletivos.map(t => t.event),
  ...titlesData.individuais.map(t => t.event),
])).map(event => {
  const champion = titlesData.coletivos.find(t => t.event === event && t.type === 'Campeão');
  const year = event.match(/\d{4}/)?.[0] || '';
  const tier = event.includes('LBFF') || event.includes('WB') ? 'S-Tier'
    : event.includes('C.O.P.A') ? 'A-Tier' : 'B-Tier';
  return { event, champion: champion?.team, year, tier };
});

const TIER_COLORS: Record<string, string> = {
  'S-Tier': '#ffd700',
  'A-Tier': '#ff4444',
  'B-Tier': '#33ccff',
  'C-Tier': '#4caf50',
  'D-Tier': '#aaa',
};

export default function OutrosTorneiosPage() {
  const { getLogoFor, openTeamProfile } = useApp();
  const [search, setSearch] = useState('');
  const [filterTier, setFilterTier] = useState('all');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = torneios.filter(t => {
    const matchSearch = t.event.toLowerCase().includes(search.toLowerCase());
    const matchTier = filterTier === 'all' || t.tier === filterTier;
    return matchSearch && matchTier;
  });

  if (selected) {
    const torneio = torneios.find(t => t.event === selected);
    const champion = titlesData.coletivos.find(t => t.event === selected && t.type === 'Campeão');
    const individuais = titlesData.individuais.filter(t => t.event === selected);

    return (
      <div>
        <button className="btn-back" onClick={() => setSelected(null)}>← Voltar para Torneios</button>

        <div className="ot-details-header">
          <div className="ot-details-badge">{torneio?.tier}</div>
          <h1 style={{ fontSize: '2em', textTransform: 'uppercase', color: '#fff', margin: '0 0 4px' }}>{selected}</h1>
          {torneio?.year && <div style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.1em' }}>{torneio.year}</div>}
        </div>

        {champion && (
          <div style={{ background: 'var(--panel-bg)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
            <div style={{ fontSize: '0.8em', color: '#ffd700', fontWeight: 900, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>
              🏆 Campeão
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }} onClick={() => openTeamProfile(champion.team)}>
              <img src={getLogoFor(champion.team)} alt={champion.team} style={{ width: 50, height: 50, objectFit: 'contain' }} onError={e => (e.currentTarget.src='/escudo.webp')} />
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.2em' }}>{champion.team}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                  {champion.players.map(p => (
                    <span key={p} style={{ background: 'rgba(0,200,255,0.1)', border: '1px solid rgba(0,200,255,0.3)', color: 'var(--accent)', padding: '2px 10px', borderRadius: 12, fontSize: '0.8em' }}>{p}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {individuais.length > 0 && (
          <div style={{ background: 'var(--panel-bg)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 900, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>
              ⭐ Prêmios Individuais
            </div>
            {individuais.map((ind, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <span style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>{ind.type}</span>
                <span style={{ fontWeight: 700 }}>{ind.player}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: 8 }}>🏆 Arquivo de Torneios</h2>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.9em' }}>
        Explore o histórico de competições de Free Fire.
      </p>

      <div className="filters" style={{ justifyContent: 'center', marginBottom: 30, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="🔍 Pesquisar torneio..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '10px 15px', borderRadius: 8, border: '1px solid var(--border)', background: '#0d1220', color: 'white', outline: 'none', width: '100%', maxWidth: 300, fontSize: '1em' }}
        />
        <select
          value={filterTier}
          onChange={e => setFilterTier(e.target.value)}
          style={{ padding: '10px', fontSize: '1em', borderRadius: 8, border: '1px solid var(--border)', background: '#0d1220', color: 'white', outline: 'none' }}
        >
          <option value="all">Todos os Tiers</option>
          {Object.keys(TIER_COLORS).map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="ot-cards-grid">
        {filtered.map(t => (
          <div
            key={t.event}
            className="ot-tournament-card"
            style={{ '--card-accent': TIER_COLORS[t.tier] || 'var(--accent)' } as React.CSSProperties}
            onClick={() => setSelected(t.event)}
          >
            <img
              src={t.event.includes('WB') ? '/wb.webp' : t.event.includes('LBFF') ? '/lbff.webp' : '/copaff.webp'}
              className="ot-card-img"
              alt={t.event}
              onError={e => (e.currentTarget.style.display = 'none')}
            />
            <div className="ot-card-name">{t.event}</div>
            {t.year && <div className="ot-card-year">{t.year}</div>}
            <div style={{ fontSize: '0.75em', fontWeight: 700, color: TIER_COLORS[t.tier] || '#aaa' }}>{t.tier}</div>

            {t.champion && (
              <div className="ot-card-champion" onClick={e => { e.stopPropagation(); openTeamProfile(t.champion!); }}>
                <img src={getLogoFor(t.champion)} alt={t.champion} onError={e => (e.currentTarget.src='/escudo.webp')} />
                {t.champion}
              </div>
            )}

            <div className="ot-card-click-hint">Ver detalhes →</div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 0' }}>
          Nenhum torneio encontrado para essa busca.
        </div>
      )}
    </div>
  );
}
