'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { SESSIONS, PROFILE_OPTIONS } from '@/lib/data';
import { Loader2, CheckCircle2, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import { getAge, MAJORITY_AGE } from '@/lib/age';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  birthDate: '',
  profile: '',
  organization: '',
  sessions: [] as string[],
  consentRgpd: false,
  consentEmail: false,
};

export function InscriptionForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const birthDateRef = useRef<HTMLInputElement>(null);

  const age = getAge(form.birthDate);
  const isMinor = age !== null && age < MAJORITY_AGE;
  // Erreur affichée seulement quand on quitte le champ (pas pendant la frappe de l'année).
  const [birthTouched, setBirthTouched] = useState(false);
  const dateInvalid = birthTouched && form.birthDate !== '' && age === null;

  // Mineur détecté dès la saisie de la date : tout le reste est effacé (RGPD) et bloqué.
  const handleBirthDate = (raw: string) => {
    // L'année est limitée à 4 chiffres, jamais plus.
    const value = raw.replace(/^(\d{4})\d+-/, '$1-');
    const a = getAge(value);
    if (a !== null && a < MAJORITY_AGE) {
      setForm({ ...INITIAL_FORM, sessions: [], birthDate: value });
    } else {
      setForm((f) => ({ ...f, birthDate: value }));
    }
  };

  const toggleSession = (id: string) => {
    setForm((f) => ({
      ...f,
      sessions: f.sessions.includes(id) ? f.sessions.filter((s) => s !== id) : [...f.sessions, id],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isMinor) {
      birthDateRef.current?.focus();
      return;
    }
    if (!form.firstName || !form.lastName || !form.email || !form.birthDate || !form.profile) {
      toast.error('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    if (age === null) {
      setBirthTouched(true);
      toast.error('Veuillez indiquer une date de naissance valide.');
      birthDateRef.current?.focus();
      return;
    }
    if (!form.consentRgpd) {
      toast.error('Veuillez accepter la politique de confidentialité.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || 'Erreur lors de l\'inscription');
      }
      const data = await res.json();
      router.push(`/inscription/confirmation?id=${data?.id ?? ''}`);
    } catch (err: any) {
      toast.error(err?.message || 'Une erreur est survenue.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Card className="mb-6">
        <CardContent className="pt-6 space-y-4">
          <h2 className="font-display text-xl font-bold">Vos coordonnées</h2>
          <div>
            <Label htmlFor="birthDate">Date de naissance *</Label>
            <Input
              id="birthDate"
              ref={birthDateRef}
              type="date"
              required
              autoComplete="bday"
              min="1900-01-01"
              max="9999-12-31"
              aria-invalid={isMinor || dateInvalid || undefined}
              aria-describedby={isMinor ? 'birthDate-desc minor-alert' : dateInvalid ? 'birthDate-desc birthDate-error' : 'birthDate-desc'}
              value={form.birthDate}
              onChange={(e) => handleBirthDate(e.target.value)}
              onBlur={() => setBirthTouched(true)}
            />
            <p id="birthDate-desc" className="text-xs text-muted-foreground mt-1">
              Année sur 4 chiffres (par exemple 1990). À remplir en premier. Elle sert uniquement à vérifier que vous êtes majeur·e et n'est pas conservée.
            </p>
          </div>

          <div aria-live="polite">
            {dateInvalid && (
              <p id="birthDate-error" className="flex items-center gap-2 text-sm font-bold text-destructive">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Date invalide : l'année doit comporter 4 chiffres, être postérieure à 1900 et la date ne peut pas être dans le futur.
              </p>
            )}
            {isMinor && (
              <div
                id="minor-alert"
                role="alert"
                className="flex gap-3 rounded-lg border-2 border-destructive p-4 text-sm text-destructive"
              >
                <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2">
                  <p className="font-bold">Inscription impossible sans un adulte</p>
                  <p>
                    Vous avez moins de {MAJORITY_AGE} ans : vous ne pouvez pas vous inscrire ni participer seul·e. Demandez à un parent ou à votre responsable légal de faire l'inscription : il ou elle devra vous accompagner le jour J.
                  </p>
                  <p>
                    Les autres champs sont bloqués et rien n'a été envoyé ni conservé. Si la date est erronée, corrigez-la pour débloquer le formulaire.
                  </p>
                </div>
              </div>
            )}
          </div>

          <fieldset disabled={isMinor} aria-label="Coordonnées" className="min-w-0 space-y-4 disabled:opacity-50">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">Prénom *</Label>
              <Input id="firstName" required autoComplete="given-name" value={form.firstName} onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))} />
            </div>
            <div>
              <Label htmlFor="lastName">Nom *</Label>
              <Input id="lastName" required autoComplete="family-name" value={form.lastName} onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))} />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email *</Label>
            <Input id="email" type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </div>
          <div>
            <Label htmlFor="profile">Vous êtes *</Label>
            <select
              id="profile"
              required
              value={form.profile}
              onChange={(e) => setForm((f) => ({ ...f, profile: e.target.value }))}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed"
              aria-describedby="profile-desc"
            >
              <option value="">Choisir un profil…</option>
              {PROFILE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <p id="profile-desc" className="text-xs text-muted-foreground mt-1">Cela nous aide à adapter la communication.</p>
          </div>
          <div>
            <Label htmlFor="organization">Organisation (facultatif)</Label>
            <Input id="organization" value={form.organization} onChange={(e) => setForm((f) => ({ ...f, organization: e.target.value }))} />
          </div>
          </fieldset>
        </CardContent>
      </Card>

      <fieldset disabled={isMinor} aria-label="Sessions, consentement et validation" className="min-w-0 disabled:opacity-50">
      <Card className="mb-6">
        <CardContent className="pt-6 space-y-3">
          <h2 className="font-display text-xl font-bold">Sessions qui vous intéressent</h2>
          <p className="text-sm text-muted-foreground">Cochez les sessions auxquelles vous souhaitez assister (facultatif, mais utile pour l'organisation).</p>
          {SESSIONS.map((s) => (
            <label key={s.id} className="flex items-start gap-3 py-2 cursor-pointer">
              <Checkbox
                checked={form.sessions.includes(s.id)}
                onCheckedChange={() => toggleSession(s.id)}
                aria-label={s.title}
              />
              <div>
                <span className="text-sm font-medium">{s.startTime} – {s.endTime} — {s.title}</span>
                <p className="text-xs text-muted-foreground">{s.room}</p>
              </div>
            </label>
          ))}
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardContent className="pt-6 space-y-4">
          <h2 className="font-display text-xl font-bold">Consentement</h2>
          <label className="flex items-start gap-3 cursor-pointer">
            <Checkbox
              checked={form.consentRgpd}
              onCheckedChange={(v) => setForm((f) => ({ ...f, consentRgpd: !!v }))}
              aria-label="Accepter la politique de confidentialité"
              required
            />
            <span className="text-sm">
              J'accepte que mes données soient traitées conformément à la <a href="/mentions-legales" className="text-primary underline" target="_blank">politique de confidentialité</a>. *
            </span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer">
            <Checkbox
              checked={form.consentEmail}
              onCheckedChange={(v) => setForm((f) => ({ ...f, consentEmail: !!v }))}
              aria-label="Recevoir des rappels par email"
            />
            <span className="text-sm">
              J'accepte de recevoir des rappels par email avant l'événement (J-30, J-7, J-1, jour J).
            </span>
          </label>
        </CardContent>
      </Card>

      <Button type="submit" size="lg" disabled={loading} className="w-full gap-2">
        {loading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
        {loading ? 'Inscription en cours…' : 'Confirmer mon inscription (gratuit)'}
      </Button>
      </fieldset>
    </form>
  );
}
