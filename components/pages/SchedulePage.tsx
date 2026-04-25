'use client';

import React, { useEffect, useState } from 'react';
import { agenda, db } from '@/data/staticData';
import { useApp } from '@/lib/AppContext';

function parseMatchDate(data: string): Date {
  const months: Record<string, number> = {
    'Janeiro': 0, 'Fevereiro': 1, 'Março': 2, 'Abril': 3, 'Maio': 4,
    'Junho': 5, 'Julho': 6, 'Agosto': 7, 'Setembro': 8, 'Outubro': 9,
    'Novembro': 10, 'Dezembro': 11,
  };
  const parts = data.split(' de ');
  const day = parseInt(parts[0]);
  const month = months[parts[1]] ?? 0;
  return new Date(new Date().getFullYear(), month, day, 13, 0, 0);
}

function Countdown({ targetDate }: { targetDate: Date }) {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    function update() {
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();
      if (diff <= 0) { setTimeStr('AO VIVO!'); return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff / 3600000) % 24).toString().padStart(2, '0');
      const m = Math.floor((diff / 60000) % 60).toString().padStart(2, '0');
      const s = Math.floor((diff / 1000) % 60).toString().padStart(2, '0');
      setTimeStr(d > 0 ? `${d}d ${h}:${m}:${s}` : `${h}:${m}:${s}`);
    }
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, [targetDate]);

  return <span>{timeStr}</span>;
}

export default function SchedulePage() {
  const { openTeamProfile, getLogoFor } = useApp();
  const now = new Date();

  // Agrupa por semana
  const weeks = Array.from(new Set(agenda.map(a => a.semana)));

  return (
    <div>
      <h2>Calendário de Confrontos</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 25, fontSize: '0.9em' }}>
        Todos os confrontos do campeonato. Clique em um grupo para ver os times.
      </p>

      {weeks.map(semana => {
        const days = agenda.filter(a => a.semana === semana);
        return (
          <div key={semana} className="schedule-week">
            <div className="schedule-week-header">Semana {semana}</div>
            {days.map((day, i) => {
              const matchDate = parseMatchDate(day.data);
              const isPast = matchDate.getTime() + 6 * 3600 * 1000 < now.getTime();
              const isLive = !isPast && matchDate.getTime() <= now.getTime();

              return (
                <div key={i} className="schedule-day">
                  <div>
                    <div className="schedule-date">
                      {day.data} — 13h
                      {isLive && (
                        <span style={{
                          marginLeft: 10, color: '#ff4444', fontSize: '0.75em',
                          fontWeight: 900, letterSpacing: 1,
                        }}>🔴 AO VIVO</span>
                      )}
                      {!isPast && !isLive && (
                        <span style={{ marginLeft: 10, color: 'var(--text-muted)', fontSize: '0.8em' }}>
                          ⏳ <Countdown targetDate={matchDate} />
                        </span>
                      )}
                    </div>
                    <div className="schedule-groups">
                      {day.grupos.map(g => (
                        <span key={g} className="schedule-group-badge">
                          Grupo {g}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Times do confronto */}
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {day.grupos.flatMap(g =>
                      db.teams.filter(t => t.grupo === g).map(t => (
                        <img
                          key={t.equipe}
                          src={getLogoFor(t.equipe)}
                          alt={t.equipe}
                          title={t.equipe}
                          style={{ width: 24, height: 24, objectFit: 'contain', cursor: 'pointer', opacity: isPast ? 0.5 : 1 }}
                          onClick={() => openTeamProfile(t.equipe)}
                          onError={e => (e.currentTarget.src = '/escudo.webp')}
                        />
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
