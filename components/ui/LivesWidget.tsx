'use client';

import React, { useEffect, useState } from 'react';
import { useApp, LiveData } from '@/lib/AppContext';

function getLiveStatus(live: LiveData): { status: 'ativo' | 'agendado' | 'offline'; timeStr?: string } {
  if (!live.data_hora || live.duracao <= 0) {
    return { status: live.ativo ? 'ativo' : 'offline' };
  }

  const now = new Date();
  let dateStr = live.data_hora.trim().replace(' ', 'T');
  if (dateStr.length === 16) dateStr += ':00';
  const start = new Date(dateStr);
  const end = new Date(start.getTime() + live.duracao * 3600 * 1000);

  if (live.ativo || (now >= start && now <= end)) return { status: 'ativo' };
  if (now < start) {
    const diff = start.getTime() - now.getTime();
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff / 3600000) % 24).toString().padStart(2, '0');
    const m = Math.floor((diff / 60000) % 60).toString().padStart(2, '0');
    const s = Math.floor((diff / 1000) % 60).toString().padStart(2, '0');
    const timeStr = d > 0 ? `${d}d ${h}:${m}:${s}` : `${h}:${m}:${s}`;
    return { status: 'agendado', timeStr };
  }
  return { status: 'offline' };
}

const BADGE_LABELS: Record<string, string> = {
  oficial: '🔴 Oficial',
  amador: '🟢 Amador',
  recomendada: '🔵 Recomendada',
};

interface LiveCardProps {
  live: LiveData;
  status: 'ativo' | 'agendado' | 'offline';
  timeStr?: string;
}

function LiveCard({ live, status, timeStr }: LiveCardProps) {
  const cardClass = status === 'ativo'
    ? `live-card ativo ${live.categoria}`
    : status === 'agendado'
    ? 'live-card agendado'
    : 'live-card offline';

  const badge = status === 'ativo'
    ? (BADGE_LABELS[live.categoria] || '🔴 AO VIVO')
    : status === 'agendado'
    ? `⏳ ${timeStr}`
    : 'Offline';

  const href = status !== 'offline' ? live.url : undefined;

  return (
    <a
      className={cardClass}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={status === 'offline' ? { pointerEvents: 'none' } : {}}
    >
      <div className="live-dot" />
      <div className="live-card-info">
        <div className="live-card-titulo">{live.titulo}</div>
        <div className="live-card-canal">{live.canal}</div>
      </div>
      <span className="live-card-badge">{badge}</span>
    </a>
  );
}

export default function LivesWidget() {
  const { lives } = useApp();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const processed = lives.map(live => {
    const { status, timeStr } = getLiveStatus(live);
    return { ...live, status, timeStr };
  });

  const active = processed.filter(l => l.status === 'ativo');
  const upcoming = processed.filter(l => l.status !== 'ativo');

  return (
    <div className="lives-widget">
      <div className="lives-split-grid">
        {/* Ao Vivo */}
        <div>
          <div style={{ fontSize: '0.75em', fontWeight: 900, color: '#ff4444', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
            🔴 Ao Vivo
          </div>
          <div className="lives-container" id="lives-on-container">
            {active.length === 0 ? (
              <div className="lives-empty" id="lives-on-empty">Nenhuma live no momento</div>
            ) : (
              active.map(live => (
                <LiveCard key={live.id} live={live} status={live.status!} timeStr={live.timeStr} />
              ))
            )}
          </div>
        </div>

        {/* Em breve / Offline */}
        <div>
          <div style={{ fontSize: '0.75em', fontWeight: 900, color: 'var(--text-muted)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
            ⏳ Em Breve
          </div>
          <div className="lives-container" id="lives-upcoming-container">
            {upcoming.length === 0 ? (
              <div className="lives-empty" id="lives-up-empty">Nenhuma live agendada</div>
            ) : (
              upcoming.map(live => (
                <LiveCard key={live.id} live={live} status={live.status!} timeStr={live.timeStr} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
