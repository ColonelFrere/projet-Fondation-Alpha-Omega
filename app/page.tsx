import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Section } from '@/components/layouts/section';
import { Container } from '@/components/layouts/container';
import { Countdown } from '@/components/countdown';
import { ForumInfoSections } from '@/components/home/forum-info-sections';
import { Users, Mic2, MessageSquare, CalendarDays, MapPin, ArrowRight, GraduationCap, BookOpen, Heart } from 'lucide-react';

const KEY_FIGURES = [
  { icon: Users, value: '2 000+', label: 'participants attendus' },
  { icon: Mic2, value: '50+', label: 'interventions' },
  { icon: MessageSquare, value: '20+', label: 'tables rondes' },
  { icon: BookOpen, value: '350 000', label: 'jeunes accompagnés par an' },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative hero-gradient py-20 sm:py-28 lg:py-36">
        <Container size="lg">
          <div className="flex flex-col items-center text-center gap-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-card border border-input px-4 py-1.5 text-sm font-medium text-primary">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              13 octobre 2027
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-wide text-primary leading-tight">
              Grand Forum<br />de l'Éducation
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Une journée de débats citoyens, gratuite et ouverte à toutes et tous,
              pour construire ensemble l'école de demain.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Maison de la Radio et de la Musique, Paris</span>
            </div>
            <Countdown />
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <Button asChild size="lg" className="gap-2">
                <Link href="/inscription">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  S'inscrire gratuitement
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="gap-2">
                <Link href="/programme">
                  Découvrir le programme
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* CHIFFRES CLÉS */}
      <Section>
        <Container size="lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {KEY_FIGURES.map((fig) => (
              <Card key={fig.label} className="text-center">
                <CardContent className="pt-6 flex flex-col items-center gap-2">
                  <fig.icon className="h-8 w-8 text-primary" aria-hidden="true" />
                  <span className="text-2xl font-display font-bold text-foreground">{fig.value}</span>
                  <span className="text-sm text-muted-foreground">{fig.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <ForumInfoSections />


      {/* POURQUOI VENIR */}
      <Section>
        <Container size="lg">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold tracking-wide mb-3">Pourquoi venir ?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Le forum parle de l'école — de la maternelle au lycée — et vous concerne, quel que soit votre parcours.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Users, title: 'Étudiants & jeunes', desc: 'Faites entendre votre voix sur l\'école que vous voulez. Rencontrez des acteurs engagés et trouvez votre mission.' },
              { icon: Heart, title: 'Parents & citoyens', desc: 'Comprenez les enjeux du décrochage scolaire. Découvrez comment agir concrètement pour l\'éducation autour de vous.' },
              { icon: Mic2, title: 'Enseignants & associations', desc: 'Partagez vos expériences, découvrez des solutions innovantes et connectez-vous avec un réseau engagé.' },
            ].map((item) => (
              <Card key={item.title} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 flex flex-col gap-3">
                  <item.icon className="h-8 w-8 text-primary" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* BILAN 2026 teaser */}
      <Section>
        <Container size="lg">
          <Card className="brand-block border-0 overflow-hidden">
            <CardContent className="py-10 px-6 md:px-12 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <p className="text-sm uppercase tracking-widest mb-2">Édition 2026 — au Cnam, Paris</p>
                <h2 className="font-display text-3xl font-bold tracking-wide mb-3">
                  900 inscrits, 48 interventions, 17 tables rondes
                </h2>
                <p className="mb-4">
                  La 1re édition a réuni des grandes voix autour du thème « Le défi du décrochage à l'heure de l'IA »,
                  avec Boris Cyrulnik comme parrain.
                </p>
                <Button asChild variant="brand">
                  <Link href="/edition-2026">
                    Revivre l'édition 2026
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              <div className="flex gap-6 text-center">
                <div>
                  <span className="text-4xl font-display font-bold">48</span>
                  <p className="text-xs">interventions</p>
                </div>
                <div>
                  <span className="text-4xl font-display font-bold">17</span>
                  <p className="text-xs">tables rondes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Container>
      </Section>

      {/* CTA FINAL */}
      <Section>
        <Container size="sm">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-wide mb-3">On vous attend le 13 octobre</h2>
            <p className="text-muted-foreground mb-6">
              L'inscription est gratuite, rapide, et vous permet de choisir les sessions qui vous intéressent.
            </p>
            <Button asChild size="lg" className="gap-2">
              <Link href="/inscription">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                S'inscrire maintenant
              </Link>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
