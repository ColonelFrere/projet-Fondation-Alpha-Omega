'use client';

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { EVENT_DATE } from '@/lib/data';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(): TimeLeft {
  const diff = new Date(EVENT_DATE).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown() {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(calcTimeLeft());
    const interval = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground" aria-label="Compte à rebours en chargement">
        <Clock className="h-5 w-5" aria-hidden="true" />
        <span>Chargement…</span>
      </div>
    );
  }

  const blocks = [
    { value: time.days, label: 'jours' },
    { value: time.hours, label: 'heures' },
    { value: time.minutes, label: 'min' },
    { value: time.seconds, label: 'sec' },
  ];

  return (
    <div
      className="flex items-center gap-3 sm:gap-4"
      role="timer"
      aria-live="polite"
      aria-atomic="true"
      aria-label={`Compte à rebours : ${time.days} jours, ${time.hours} heures, ${time.minutes} minutes, ${time.seconds} secondes avant le forum`}
    >
      {blocks.map((b) => (
        <div key={b.label} className="flex flex-col items-center">
          <span className="text-2xl sm:text-3xl font-display font-bold text-primary tabular-nums">
            {String(b.value).padStart(2, '0')}
          </span>
          <span className="text-xs text-muted-foreground">{b.label}</span>
        </div>
      ))}
    </div>
  );
}
