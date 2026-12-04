import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Calendar, Clock, MapPin } from 'lucide-react';
import { ConfirmationActions } from './_components/confirmation-actions';

export const metadata = { title: 'Inscription confirmée' };

export default async function ConfirmationPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const params = await searchParams;
  const id = params?.id ?? '';

  return (
    <Section>
      <Container size="md">
        <Card>
          <CardContent className="pt-8 pb-8 text-center space-y-6">
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto" aria-hidden="true" />
            <h1 className="font-display text-3xl font-bold">Inscription confirmée !</h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Merci pour votre inscription. Vous recevrez des rappels par email si vous avez donné votre accord.
            </p>

            <div className="bg-muted rounded-lg p-6 space-y-3 text-left max-w-sm mx-auto">
              <h2 className="font-display text-lg font-bold">Mon billet</h2>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Mercredi 13 octobre 2027</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Accueil dès 8h30</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Maison de la Radio, Paris 16e</span>
              </div>
              {id && <p className="text-xs text-muted-foreground">Référence : {id}</p>}
            </div>

            <ConfirmationActions />

            <p className="text-sm text-primary font-medium">
              💡 Conseil : arrivez avant 9h pour ne rien manquer de cette journée unique !
            </p>
          </CardContent>
        </Card>
      </Container>
    </Section>
  );
}
