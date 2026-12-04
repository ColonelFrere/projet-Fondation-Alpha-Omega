'use client';

import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PROFILE_OPTIONS } from '@/lib/data';
import { Users, Download, LogOut, RefreshCw, Loader2 } from 'lucide-react';

interface Registration {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profile: string;
  organization: string | null;
  sessions: string[];
  consentRgpd: boolean;
  consentEmail: boolean;
  createdAt: string;
}

export function AdminDashboard() {
  const { data: session } = useSession();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/registrations');
      if (res.ok) {
        const data = await res.json();
        setRegistrations(data ?? []);
      }
    } catch { /* ignore */ } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const profileLabel = (val: string) => PROFILE_OPTIONS.find((p) => p.value === val)?.label ?? val;

  const profileCounts = (registrations ?? []).reduce((acc: Record<string, number>, r: Registration) => {
    acc[r.profile] = (acc[r.profile] ?? 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold">Administration</h1>
          <p className="text-sm text-muted-foreground">Connecté en tant que {session?.user?.email ?? 'admin'}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={fetchData} disabled={loading} className="gap-1">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Actualiser
          </Button>
          <a href="/api/admin/registrations/export">
            <Button variant="outline" size="sm" className="gap-1">
              <Download className="h-4 w-4" aria-hidden="true" />
              Export CSV
            </Button>
          </a>
          <Button variant="ghost" size="sm" onClick={() => signOut({ redirectTo: '/' })} className="gap-1">
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Déconnexion
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="pt-6 text-center">
            <Users className="h-6 w-6 text-primary mx-auto mb-1" aria-hidden="true" />
            <span className="text-2xl font-display font-bold">{registrations?.length ?? 0}</span>
            <p className="text-xs text-muted-foreground">inscriptions totales</p>
          </CardContent>
        </Card>
        {Object.entries(profileCounts).slice(0, 3).map(([key, count]) => (
          <Card key={key}>
            <CardContent className="pt-6 text-center">
              <span className="text-2xl font-display font-bold">{count}</span>
              <p className="text-xs text-muted-foreground">{profileLabel(key)}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" aria-label="Chargement" />
        </div>
      ) : (
        <Card>
          <CardContent className="pt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Nom</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Email</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Profil</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Sessions</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody>
                {(registrations ?? []).map((r) => (
                  <tr key={r.id} className="border-b border-border/50 hover:bg-muted/50">
                    <td className="py-3 px-2">{r.firstName} {r.lastName}</td>
                    <td className="py-3 px-2 text-muted-foreground">{r.email}</td>
                    <td className="py-3 px-2"><Badge variant="outline">{profileLabel(r.profile)}</Badge></td>
                    <td className="py-3 px-2 text-muted-foreground">{r.sessions?.length ?? 0} session(s)</td>
                    <td className="py-3 px-2 text-muted-foreground text-xs">{r.createdAt ? new Date(r.createdAt).toLocaleDateString('fr-FR') : ''}</td>
                  </tr>
                ))}
                {(registrations?.length ?? 0) === 0 && (
                  <tr><td colSpan={5} className="py-8 text-center text-muted-foreground">Aucune inscription pour le moment.</td></tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
