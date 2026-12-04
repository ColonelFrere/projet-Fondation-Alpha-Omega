import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { PageHeader } from '@/components/layouts/page-header';
import { InscriptionForm } from './_components/inscription-form';

export const metadata = { title: 'Inscription' };

export default function InscriptionPage() {
  return (
    <Section>
      <Container size="md">
        <PageHeader
          title="Inscription gratuite"
          description="Remplissez ce formulaire pour réserver votre place au Grand Forum de l'Éducation 2027. C'est rapide, gratuit et sans engagement."
        />
        <InscriptionForm />
      </Container>
    </Section>
  );
}
