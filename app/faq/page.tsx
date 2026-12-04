import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { PageHeader } from '@/components/layouts/page-header';
import { FAQ_ITEMS } from '@/lib/data';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata = { title: 'FAQ' };

export default function FAQPage() {
  return (
    <Section>
      <Container size="md">
        <PageHeader
          title="Questions fréquentes"
          description="Tout ce que vous devez savoir avant de venir au Grand Forum de l'Éducation."
        />
        <h2 className="sr-only">Liste des questions</h2>
        <Accordion type="single" collapsible className="space-y-2">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-lg px-4">
              <AccordionTrigger className="text-left font-medium">{item.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Section>
  );
}
