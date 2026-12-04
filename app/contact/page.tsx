import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { PageHeader } from '@/components/layouts/page-header';
import { ContactForm } from './_components/contact-form';

export const metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <Section>
      <Container size="md">
        <PageHeader
          title="Contact"
          description="Une question, une demande particulière, un besoin d'accessibilité ? Écrivez-nous."
        />
        <ContactForm />
      </Container>
    </Section>
  );
}
