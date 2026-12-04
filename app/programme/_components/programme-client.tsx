'use client';

import { useState } from 'react';
import { SESSIONS, THEME_LABELS, AUDIENCE_LABELS, SPEAKERS, type SessionTheme, type AudienceTag } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Users, Filter, X } from 'lucide-react';

const ALL_THEMES = Object.keys(THEME_LABELS) as SessionTheme[];
const ALL_AUDIENCES = Object.keys(AUDIENCE_LABELS) as AudienceTag[];

export function ProgrammeClient() {
  const [filterTheme, setFilterTheme] = useState<SessionTheme | null>(null);
  const [filterAudience, setFilterAudience] = useState<AudienceTag | null>(null);

  const filtered = SESSIONS.filter((s) => {
    if (filterTheme && s.theme !== filterTheme) return false;
    if (filterAudience && !s.audiences.includes(filterAudience)) return false;
    return true;
  });

  const hasFilter = filterTheme || filterAudience;

  return (
    <div>
      {/* Filtres */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <span className="text-sm font-medium text-muted-foreground">Thème :</span>
          {ALL_THEMES.map((t) => (
            <Button
              key={t}
              variant={filterTheme === t ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterTheme(filterTheme === t ? null : t)}
              aria-pressed={filterTheme === t}
            >
              {THEME_LABELS[t]}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <span className="text-sm font-medium text-muted-foreground">Public :</span>
          {ALL_AUDIENCES.map((a) => (
            <Button
              key={a}
              variant={filterAudience === a ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterAudience(filterAudience === a ? null : a)}
              aria-pressed={filterAudience === a}
            >
              {AUDIENCE_LABELS[a]}
            </Button>
          ))}
        </div>
        {hasFilter && (
          <Button variant="ghost" size="sm" onClick={() => { setFilterTheme(null); setFilterAudience(null); }} className="gap-1">
            <X className="h-3 w-3" aria-hidden="true" /> Effacer les filtres
          </Button>
        )}
      </div>

      {/* Sessions */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <p className="text-muted-foreground text-center py-8">Aucune session ne correspond à vos filtres.</p>
        )}
        {filtered.map((s) => {
          const sessionSpeakers = (s.speakers ?? []).map((id: string) => SPEAKERS.find((sp) => sp.id === id)).filter(Boolean);
          return (
            <Card key={s.id} className="hover:shadow-md transition-shadow">
              <CardContent className="py-5 px-6">
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="flex items-center gap-2 md:w-32 shrink-0 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{s.startTime} – {s.endTime}</span>
                  </div>
                  <div className="flex-1">
                    <h2 className="font-display text-lg font-bold mb-1">{s.title}</h2>
                    <p className="text-sm text-muted-foreground mb-2">{s.description}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className="gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" /> {s.room}
                      </Badge>
                      <Badge>{THEME_LABELS[s.theme]}</Badge>
                      {sessionSpeakers.map((sp: any) => (
                        <Badge key={sp?.id} variant="secondary">{sp?.name}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
