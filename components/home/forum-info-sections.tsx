import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Section } from '@/components/layouts/section';
import { Container } from '@/components/layouts/container';
import { SESSIONS, EVENT_VENUE, EVENT_ADDRESS } from '@/lib/data';
import { ArrowRight, Mic2, MessageSquare, Users, Landmark, CalendarDays, MapPin, Ticket, Clock } from 'lucide-react';

const ESSENTIALS = [
  { icon: CalendarDays, term: 'Quand', desc: 'Mercredi 13 octobre 2027, toute la journée (accueil dès 8h30)' },
  { icon: MapPin, term: 'Où', desc: `${EVENT_VENUE}, ${EVENT_ADDRESS}` },
  { icon: Ticket, term: 'Combien', desc: 'Gratuit, sur inscription. Événement à but non lucratif.' },
  { icon: Users, term: 'Pour qui', desc: 'Étudiants, parents, enseignants, citoyens, journalistes, associations : tout le monde.' },
];

const FORMATS = [
  { icon: Mic2, title: 'Interventions', desc: 'Des chercheurs, des acteurs de terrain et des grandes voix de l’éducation partagent leurs constats et leurs solutions.' },
  { icon: MessageSquare, title: 'Tables rondes', desc: 'Des débats ouverts où les points de vue se confrontent, avec des temps de questions du public.' },
  { icon: Users, title: 'Ateliers', desc: 'Des formats plus courts et concrets pour repartir avec des outils, que vous soyez parent, étudiant ou enseignant.' },
  { icon: Landmark, title: 'Paroles institutionnelles', desc: 'Des responsables publics peuvent être invités à s’exprimer. Le forum reste neutre et accueille tous les bords.' },
];

const PARTNERS = ['Agir pour l’école', 'Afev', 'Energie Jeunes', 'Entreprendre Pour Apprendre', 'Écolhuma', 'Missions Locales', 'LISA'];

export function ForumInfoSections() {
  const preview = SESSIONS.slice(0, 4);

  return (
    <>
      {/* LE FORUM EN BREF */}
      <Section>
        <Container size="lg">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-wide mb-4">Le Grand Forum, c’est quoi ?</h2>
              <div className="space-y-4 text-foreground">
                <p>
                  Le Grand Forum de l’Éducation est une journée de débats citoyens organisée par la Fondation AlphaOmega.
                  Il réunit en un même lieu celles et ceux qui font l’école, la vivent ou s’en inquiètent : jeunes, familles,
                  enseignants, associations, chercheurs, journalistes et responsables publics.
                </p>
                <p>
                  La 1re édition s’est tenue le 15 octobre 2026 au Cnam, à Paris, sur le thème
                  « Le défi du décrochage à l’heure de l’IA ». Pour sa 2e édition, le forum s’installe à la Maison de la Radio
                  et veut s’ouvrir bien au-delà du monde associatif : l’objectif est d’accueillir 2 000 à 3 000 personnes.
                </p>
              </div>
            </div>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-display text-xl font-bold mb-4">L’essentiel</h3>
                <dl className="space-y-4">
                  {ESSENTIALS.map((e) => (
                    <div key={e.term}>
                      <dt className="flex items-center gap-2 font-bold">
                        <e.icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                        {e.term}
                      </dt>
                      <dd className="text-sm pl-7">{e.desc}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </div>
        </Container>
      </Section>

      {/* FORMATS */}
      <Section>
        <Container size="lg">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold tracking-wide mb-3">Une journée, plusieurs façons de participer</h2>
            <p className="max-w-2xl mx-auto">
              Vous pouvez venir pour une session ou pour toute la journée : chaque format est pensé pour écouter, débattre et agir.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FORMATS.map((f) => (
              <li key={f.title}>
                <Card className="h-full">
                  <CardContent className="pt-6 flex flex-col gap-3">
                    <f.icon className="h-8 w-8 text-primary" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold">{f.title}</h3>
                    <p className="text-sm">{f.desc}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* AVANT-GOÛT DU PROGRAMME */}
      <Section>
        <Container size="lg">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-wide mb-2">Un avant-goût du programme</h2>
              <p>Programme provisoire, susceptible d’évoluer : les intervenants seront annoncés au fil des semaines.</p>
            </div>
            <Button asChild variant="outline" className="gap-2 self-start sm:self-auto">
              <Link href="/programme">
                Tout le programme
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <ol className="space-y-3">
            {preview.map((s) => (
              <li key={s.id}>
                <Card>
                  <CardContent className="py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                    <p className="flex items-center gap-2 font-bold text-primary shrink-0 sm:w-36">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      <span>
                        <time>{s.startTime}</time> – <time>{s.endTime}</time>
                      </span>
                    </p>
                    <div>
                      <h3 className="font-bold">{s.title}</h3>
                      <p className="text-sm">{s.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ORGANISATEUR */}
      <Section>
        <Container size="lg">
          <Card>
            <CardContent className="py-8 px-6 md:px-10 grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4">
                <h2 className="font-display text-3xl font-bold tracking-wide">Organisé par la Fondation AlphaOmega</h2>
                <p>
                  La Fondation AlphaOmega agit pour la réussite éducative des jeunes et contre le décrochage scolaire.
                  Elle soutient de grandes associations éducatives selon le modèle de la <em>venture philanthropy</em> :
                  elle les aide à se structurer comme des entreprises à fort potentiel pour changer d’échelle.
                </p>
                <div>
                  <h3 className="font-bold mb-2">Quelques associations soutenues</h3>
                  <ul className="flex flex-wrap gap-2">
                    {PARTNERS.map((p) => (
                      <li key={p} className="rounded-full border border-border px-3 py-1 text-sm">{p}</li>
                    ))}
                  </ul>
                </div>
                <Button asChild variant="outline" className="gap-2">
                  <Link href="/fondation">
                    Découvrir la Fondation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              <dl className="grid grid-cols-2 lg:grid-cols-1 gap-6 content-center">
                <div className="flex flex-col-reverse">
                  <dt className="text-sm">jeunes accompagnés chaque année par les associations partenaires</dt>
                  <dd className="font-display text-4xl font-bold text-primary">350 000</dd>
                </div>
                <div className="flex flex-col-reverse">
                  <dt className="text-sm">enseignants touchés chaque année</dt>
                  <dd className="font-display text-4xl font-bold text-primary">225 000</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </Container>
      </Section>
    </>
  );
}
