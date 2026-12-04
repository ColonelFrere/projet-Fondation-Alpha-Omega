import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { PageHeader } from '@/components/layouts/page-header';
import { SPEAKERS } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { User } from 'lucide-react';

export const metadata = { title: 'Intervenants' };

export default function IntervenantsPage() {
  return (
    <Section>
      <Container size="lg">
        <PageHeader
          title="Intervenants"
          description="Les intervenants de l'édition 2027 seront annoncés progressivement. Voici les profils prévus — les noms définitifs seront dévoilés prochainement."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPEAKERS.map((speaker) => (
            <Card key={speaker.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6 flex flex-col items-center text-center gap-3">
                <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
                  <User className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
                </div>
                <h2 className="font-display text-lg font-bold">{speaker.name}</h2>
                <p className="text-sm text-primary font-medium">{speaker.role}</p>
                {speaker.organization && <p className="text-xs text-muted-foreground">{speaker.organization}</p>}
                <p className="text-sm text-muted-foreground">{speaker.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
