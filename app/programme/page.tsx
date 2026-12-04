import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { PageHeader } from '@/components/layouts/page-header';
import { ProgrammeClient } from './_components/programme-client';

export const metadata = { title: 'Programme' };

export default function ProgrammePage() {
  return (
    <Section>
      <Container size="lg">
        <PageHeader
          title="Programme de la journée"
          description="Filtrez par thème ou par public pour trouver les sessions qui vous intéressent. Le programme 2027 est en cours de construction — les sessions ci-dessous sont données à titre indicatif."
        />
        <ProgrammeClient />
      </Container>
    </Section>
  );
}
