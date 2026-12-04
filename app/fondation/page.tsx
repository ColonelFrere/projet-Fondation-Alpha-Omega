import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { PageHeader } from '@/components/layouts/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Users, GraduationCap, TrendingUp } from 'lucide-react';

export const metadata = { title: 'La Fondation' };

export default function FondationPage() {
  return (
    <Section>
      <Container size="lg">
        <PageHeader
          title="La Fondation AlphaOmega"
          description="Depuis sa création, la Fondation AlphaOmega agit pour la réussite éducative des jeunes et contre le décrochage scolaire."
        />

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <Card>
            <CardContent className="pt-6">
              <Heart className="h-8 w-8 text-primary mb-3" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold mb-2">Venture philanthropy</h2>
              <p className="text-sm text-muted-foreground">
                La Fondation soutient de grandes associations éducatives — Agir pour l'école, Afev, Énergie Jeunes, Entreprendre Pour Apprendre, Écolhuma, les Missions Locales, LISA… — selon le modèle de la venture philanthropy : elle les aide à se structurer comme des entreprises à fort potentiel pour changer d'échelle.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <TrendingUp className="h-8 w-8 text-primary mb-3" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold mb-2">Changer d'échelle</h2>
              <p className="text-sm text-muted-foreground">
                L'objectif : aider ces associations à grandir et à toucher toujours plus de jeunes et d'enseignants, en leur apportant un soutien financier, stratégique et opérationnel.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" aria-hidden="true" />
              <span className="text-3xl font-display font-bold">350 000</span>
              <p className="text-sm text-muted-foreground">jeunes accompagnés chaque année</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <GraduationCap className="h-8 w-8 text-primary mx-auto mb-2" aria-hidden="true" />
              <span className="text-3xl font-display font-bold">225 000</span>
              <p className="text-sm text-muted-foreground">enseignants touchés</p>
            </CardContent>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
