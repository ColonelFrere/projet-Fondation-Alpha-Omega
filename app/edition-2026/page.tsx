import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { PageHeader } from '@/components/layouts/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Mic2, MessageSquare, Star, TrendingUp, Calendar } from 'lucide-react';

export const metadata = { title: 'Édition 2026' };

const STATS = [
  { icon: Calendar, value: '15 octobre 2026', label: 'Date' },
  { icon: Users, value: '~360', label: 'participants le jour J' },
  { icon: Mic2, value: '48', label: 'interventions' },
  { icon: MessageSquare, value: '17', label: 'tables rondes' },
  { icon: Star, value: 'Boris Cyrulnik', label: 'parrain de l\'édition' },
  { icon: TrendingUp, value: '900', label: 'billets réservés' },
];

export default function Edition2026Page() {
  return (
    <Section>
      <Container size="lg">
        <PageHeader
          title="Édition 2026 — Retour sur la 1re édition"
          description="Le 15 octobre 2026, le Grand Forum de l'Éducation s'est tenu pour la première fois au Cnam, à Paris, sur le thème « Le défi du décrochage à l'heure de l'IA »."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {STATS.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-6 flex flex-col items-center text-center gap-2">
                <stat.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                <span className="text-xl font-display font-bold">{stat.value}</span>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mb-8">
          <CardContent className="pt-6 space-y-4">
            <h2 className="font-display text-2xl font-bold">Ce que nous avons appris</h2>
            <p className="text-muted-foreground">
              Plus de 900 billets ont été réservés, mais environ 360 personnes sont venues le jour J — soit un taux de présence d'environ 41 %. La salle venait en majorité de l'écosystème de la fondation (associations, fondations, acteurs de terrain). Les étudiants, la presse, les parents et les citoyens étaient très peu nombreux.
            </p>
            <p className="text-muted-foreground">
              Pour l'édition 2027, l'ambition est de passer à 2 000 à 3 000 participants, en ouvrant le forum au-delà de ce public institutionnel. C'est pourquoi nous avons repensé entièrement le site, la communication et le parcours d'inscription.
            </p>
          </CardContent>
        </Card>

        <Card className="brand-block border-0">
          <CardContent className="pt-6 text-center">
            <h2 className="font-display text-2xl font-bold mb-2">Thème 2026</h2>
            <p className="text-3xl font-display font-bold tracking-wide">« Le défi du décrochage à l'heure de l'IA »</p>
            <p className="mt-3">Parrain : Boris Cyrulnik</p>
          </CardContent>
        </Card>
      </Container>
    </Section>
  );
}
