import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { PageHeader } from '@/components/layouts/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Train, Bus, Accessibility, Clock, Bike } from 'lucide-react';

export const metadata = { title: 'Infos pratiques' };

export default function InfosPratiquesPage() {
  return (
    <Section>
      <Container size="lg">
        <PageHeader
          title="Infos pratiques"
          description="Tout ce qu'il faut savoir pour venir au Grand Forum de l'Éducation le 13 octobre 2027."
        />

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Lieu */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <MapPin className="h-6 w-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-lg font-bold mb-2">Lieu</h2>
                  <p className="text-muted-foreground">Maison de la Radio et de la Musique</p>
                  <p className="text-sm text-muted-foreground">116 avenue du Président Kennedy, 75016 Paris</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Horaires */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Clock className="h-6 w-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-lg font-bold mb-2">Horaires</h2>
                  <p className="text-muted-foreground">Accueil dès <strong>8h30</strong></p>
                  <p className="text-muted-foreground">Première session à <strong>9h00</strong></p>
                  <p className="text-muted-foreground">Fin de journée vers <strong>17h30</strong></p>
                  <p className="text-sm text-primary mt-2 font-medium">
                    💡 Conseil : arrivez tôt le matin pour profiter de toute la journée !
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transports */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Train className="h-6 w-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-lg font-bold mb-2">Transports en commun</h2>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li><strong>Métro ligne 6</strong> — Station Passy</li>
                    <li><strong>Métro ligne 9</strong> — Station Ranelagh</li>
                    <li><strong>RER C</strong> — Avenue du Président Kennedy</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bus & Vélo */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Bus className="h-6 w-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-lg font-bold mb-2">Bus & vélo</h2>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li><strong>Bus</strong> — Lignes 22, 52, 72</li>
                    <li className="flex items-center gap-1"><Bike className="h-3 w-3" aria-hidden="true" /> <strong>Vélib'</strong> — Station à proximité</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Accessibilité */}
        <Card className="bg-accent">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Accessibility className="h-6 w-6 text-accent-foreground shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-display text-lg font-bold mb-2 text-accent-foreground">Accessibilité PMR</h2>
                <p className="text-sm text-accent-foreground">
                  La Maison de la Radio est entièrement accessible aux personnes à mobilité réduite.
                  Des places sont réservées dans les auditoriums. Si vous avez des besoins spécifiques,
                  n'hésitez pas à nous contacter via le formulaire de contact.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Container>
    </Section>
  );
}
