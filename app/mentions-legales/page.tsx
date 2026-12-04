import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = { title: 'Mentions légales & Politique de confidentialité' };

export default function MentionsLegalesPage() {
  return (
    <Section>
      <Container size="md">
        <h1 className="font-display text-3xl font-bold tracking-wide mb-8">Mentions légales & Politique de confidentialité</h1>

        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-3">
              <h2 className="font-display text-xl font-bold">Éditeur du site</h2>
              <p className="text-sm text-muted-foreground">
                Fondation AlphaOmega<br />
                [Adresse à compléter]<br />
                [Contact à compléter]
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-3">
              <h2 className="font-display text-xl font-bold">Protection des données personnelles (RGPD)</h2>
              <p className="text-sm text-muted-foreground">
                Les données collectées via le formulaire d'inscription (nom, prénom, email, profil, organisation) sont traitées par la Fondation AlphaOmega exclusivement pour l'organisation du Grand Forum de l'Éducation.
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Finalités :</strong> gestion des inscriptions, envoi de rappels (uniquement si consentement), suivi de la fréquentation.
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Base légale :</strong> consentement de la personne concernée.
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Durée de conservation :</strong> les données sont conservées jusqu'à 3 mois après l'événement, puis supprimées.
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Droits :</strong> vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition. Pour l'exercer, contactez-nous via le formulaire de contact.
              </p>
              <p className="text-sm text-muted-foreground">
                Aucune donnée n'est transmise à des tiers à des fins commerciales.
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Mineurs :</strong> l'inscription en ligne est réservée aux personnes majeures (18 ans et plus). La date de naissance sert uniquement à vérifier la majorité au moment de l'inscription : elle n'est jamais enregistrée. Si la personne a moins de 18 ans, l'inscription est bloquée, aucune donnée n'est conservée, et les autres champs du formulaire sont effacés puis bloqués. Un mineur peut participer s'il est inscrit par un parent ou un représentant légal, qui l'accompagne le jour de l'événement.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-3">
              <h2 className="font-display text-xl font-bold">Cookies</h2>
              <p className="text-sm text-muted-foreground">
                Ce site utilise uniquement des cookies strictement nécessaires au fonctionnement (session, préférence de thème). Aucun cookie publicitaire ou de traçage n'est utilisé.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-3">
              <h2 className="font-display text-xl font-bold">Accessibilité</h2>
              <p className="text-sm text-muted-foreground">
                Ce site a été conçu en respectant les critères du RGAA et des WCAG 2.2 (niveau AA minimum) : HTML sémantique, navigation au clavier, contrastes élevés, lien d'évitement, compatibilité lecteur d'écran, mode sombre.
              </p>
            </CardContent>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
