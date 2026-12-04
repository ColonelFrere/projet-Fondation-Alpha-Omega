// === DONNÉES D'EXEMPLE — Programme, Intervenants, FAQ ===
// Toutes ces données sont facilement modifiables ici.

export const EVENT_DATE = '2027-10-13T08:30:00+02:00';
export const EVENT_VENUE = 'Maison de la Radio et de la Musique';
export const EVENT_ADDRESS = '116 avenue du Président Kennedy, 75016 Paris';

export type SessionTheme = 'ia-education' | 'decrochage' | 'parents' | 'enseignants' | 'citoyennete' | 'table-ronde' | 'grand-oral';
export type AudienceTag = 'etudiants' | 'parents' | 'citoyens' | 'enseignants' | 'journalistes' | 'associations';

export interface ForumSession {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  room: string;
  theme: SessionTheme;
  audiences: AudienceTag[];
  speakers: string[];
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  organization: string;
  bio: string;
  imageUrl?: string;
}

export const PROFILE_OPTIONS = [
  { value: 'etudiant', label: 'Étudiant·e' },
  { value: 'parent', label: 'Parent d\'élève' },
  { value: 'citoyen', label: 'Citoyen·ne' },
  { value: 'enseignant', label: 'Enseignant·e' },
  { value: 'journaliste', label: 'Journaliste' },
  { value: 'association', label: 'Association / Fondation' },
  { value: 'entreprise', label: 'Entreprise / Mécène' },
  { value: 'autre', label: 'Autre' },
];

export const SPEAKERS: Speaker[] = [
  {
    id: 's1',
    name: 'À confirmer — Intervenant·e 1',
    role: 'Parrain / Marraine de l\'édition 2027',
    organization: '',
    bio: 'Le parrain ou la marraine de cette 2e édition sera annoncé prochainement.',
  },
  {
    id: 's2',
    name: 'À confirmer — Intervenant·e 2',
    role: 'Expert·e en éducation',
    organization: '',
    bio: 'Spécialiste reconnu·e des politiques éducatives et de l\'innovation pédagogique.',
  },
  {
    id: 's3',
    name: 'À confirmer — Intervenant·e 3',
    role: 'Responsable associatif',
    organization: '',
    bio: 'Acteur ou actrice de terrain engagé·e dans la lutte contre le décrochage scolaire.',
  },
  {
    id: 's4',
    name: 'À confirmer — Intervenant·e 4',
    role: 'Chercheur / Chercheuse',
    organization: '',
    bio: 'Chercheur ou chercheuse en sciences de l\'éducation ou en neurosciences.',
  },
];

export const SESSIONS: ForumSession[] = [
  {
    id: 'sess-1',
    title: 'Ouverture — L\'éducation, un défi collectif',
    description: 'Discours d\'ouverture et présentation des enjeux de cette 2e édition.',
    startTime: '09:00',
    endTime: '09:30',
    room: 'Grand Auditorium',
    theme: 'citoyennete',
    audiences: ['etudiants', 'parents', 'citoyens', 'enseignants', 'journalistes', 'associations'],
    speakers: ['s1'],
  },
  {
    id: 'sess-2',
    title: 'Table ronde — L\'IA au service de la réussite scolaire',
    description: 'Comment l\'intelligence artificielle peut aider les enseignants et personnaliser l\'apprentissage ?',
    startTime: '09:45',
    endTime: '10:45',
    room: 'Grand Auditorium',
    theme: 'ia-education',
    audiences: ['enseignants', 'etudiants', 'citoyens'],
    speakers: ['s2', 's4'],
  },
  {
    id: 'sess-3',
    title: 'Atelier — Parents, premiers éducateurs',
    description: 'Comment accompagner son enfant dans sa scolarité ? Outils et témoignages.',
    startTime: '11:00',
    endTime: '12:00',
    room: 'Salle 1',
    theme: 'parents',
    audiences: ['parents', 'citoyens'],
    speakers: ['s3'],
  },
  {
    id: 'sess-4',
    title: 'Débat — Décrochage scolaire : prévenir plutôt que guérir',
    description: 'Échanges sur les stratégies de prévention du décrochage dès la maternelle.',
    startTime: '11:00',
    endTime: '12:00',
    room: 'Grand Auditorium',
    theme: 'decrochage',
    audiences: ['enseignants', 'associations', 'citoyens'],
    speakers: ['s2', 's3'],
  },
  {
    id: 'sess-5',
    title: 'Pause déjeuner & networking',
    description: 'Moment d\'échange libre entre les participants, intervenants et associations.',
    startTime: '12:30',
    endTime: '14:00',
    room: 'Espace Foyer',
    theme: 'citoyennete',
    audiences: ['etudiants', 'parents', 'citoyens', 'enseignants', 'journalistes', 'associations'],
    speakers: [],
  },
  {
    id: 'sess-6',
    title: 'Table ronde — Enseignants : redonner du sens au métier',
    description: 'Quelles conditions pour attirer, former et retenir les enseignants ?',
    startTime: '14:00',
    endTime: '15:00',
    room: 'Grand Auditorium',
    theme: 'enseignants',
    audiences: ['enseignants', 'etudiants', 'associations'],
    speakers: ['s4'],
  },
  {
    id: 'sess-7',
    title: 'Atelier — Citoyens engagés pour l\'école',
    description: 'Comment s\'engager concrètement pour l\'éducation dans son quartier ?',
    startTime: '14:00',
    endTime: '15:00',
    room: 'Salle 2',
    theme: 'citoyennete',
    audiences: ['citoyens', 'parents', 'associations'],
    speakers: ['s3'],
  },
  {
    id: 'sess-8',
    title: 'Grand Oral — Les responsables politiques face à l\'éducation',
    description: 'Clôture de la journée : interventions de responsables politiques de tous bords, dans le respect de la neutralité.',
    startTime: '16:00',
    endTime: '17:30',
    room: 'Grand Auditorium',
    theme: 'grand-oral',
    audiences: ['etudiants', 'parents', 'citoyens', 'enseignants', 'journalistes', 'associations'],
    speakers: [],
  },
];

export const THEME_LABELS: Record<SessionTheme, string> = {
  'ia-education': 'IA & Éducation',
  'decrochage': 'Décrochage scolaire',
  'parents': 'Parents & Famille',
  'enseignants': 'Enseignants',
  'citoyennete': 'Citoyenneté',
  'table-ronde': 'Table ronde',
  'grand-oral': 'Grand Oral',
};

export const AUDIENCE_LABELS: Record<AudienceTag, string> = {
  'etudiants': 'Étudiants',
  'parents': 'Parents',
  'citoyens': 'Citoyens',
  'enseignants': 'Enseignants',
  'journalistes': 'Journalistes',
  'associations': 'Associations',
};

export const FAQ_ITEMS = [
  {
    question: 'Le forum est-il gratuit ?',
    answer: 'Oui, le Grand Forum de l\'Éducation est entièrement gratuit et ouvert à toutes et tous. L\'inscription est obligatoire pour des raisons d\'organisation et de sécurité.',
  },
  {
    question: 'Qui peut participer ?',
    answer: 'Tout le monde ! Étudiants, parents, enseignants, citoyens, journalistes, acteurs associatifs… Le forum est un espace de débat citoyen ouvert.',
  },
  {
    question: 'Comment se rendre à la Maison de la Radio ?',
    answer: 'Métro ligne 6 (Passy) ou ligne 9 (Ranelagh), RER C (Avenue du Président Kennedy), bus 22, 52, 72. L\'entrée est accessible aux personnes à mobilité réduite.',
  },
  {
    question: 'Y a-t-il un parking ?',
    answer: 'Il n\'y a pas de parking dédié. Nous recommandons les transports en commun ou le Vélib\' (station à proximité).',
  },
  {
    question: 'Puis-je venir pour une partie de la journée seulement ?',
    answer: 'Bien sûr. Lors de votre inscription, choisissez les sessions qui vous intéressent. Mais nous vous encourageons à arriver dès le matin pour profiter pleinement de la journée !',
  },
  {
    question: 'Le forum est-il accessible aux personnes en situation de handicap ?',
    answer: 'Oui. La Maison de la Radio est accessible PMR. Si vous avez des besoins spécifiques, contactez-nous et nous ferons le nécessaire.',
  },
  {
    question: 'Mes données personnelles sont-elles protégées ?',
    answer: 'Oui. Vos données sont traitées conformément au RGPD, uniquement pour l\'organisation du forum. Consultez notre politique de confidentialité pour plus de détails.',
  },
];

export const REMINDER_TEMPLATES = [
  { id: 'j-30', label: 'J-30', subject: 'Plus que 30 jours avant le Grand Forum de l\'Éducation !', body: 'Bonjour {prénom},\n\nLe Grand Forum de l\'Éducation 2027, c\'est dans un mois ! Préparez-vous à une journée riche en échanges sur l\'avenir de l\'école.\n\nVotre inscription est confirmée. Ajoutez l\'événement à votre calendrier pour ne pas oublier.\n\nÀ très bientôt,\nL\'équipe du Grand Forum' },
  { id: 'j-7', label: 'J-7', subject: 'C\'est la semaine prochaine !', body: 'Bonjour {prénom},\n\nDans 7 jours, retrouvez-nous à la Maison de la Radio pour le Grand Forum de l\'Éducation. Voici les sessions que vous avez sélectionnées :\n{sessions}\n\nConseil : arrivez avant 9h pour ne rien manquer !\n\nÀ mercredi,\nL\'équipe du Grand Forum' },
  { id: 'j-1', label: 'J-1', subject: 'C\'est demain — on vous attend !', body: 'Bonjour {prénom},\n\nDemain, c\'est le jour J ! Le Grand Forum de l\'Éducation vous attend à la Maison de la Radio dès 8h30.\n\n📍 116 avenue du Président Kennedy, 75016 Paris\n🚇 Métro Passy (ligne 6) ou Ranelagh (ligne 9)\n\nMontrez votre billet (email de confirmation) à l\'accueil.\n\nÀ demain !' },
  { id: 'jour-j', label: 'Jour J (matin)', subject: 'On y est ! Bienvenue au Grand Forum', body: 'Bonjour {prénom},\n\nC\'est aujourd\'hui ! Les portes ouvrent à 8h30, la première session démarre à 9h.\n\n☀️ Bonne journée au Grand Forum de l\'Éducation 2027 !\n\n#GrandForumEducation' },
];
