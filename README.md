# Grand Forum de l'Éducation 2027 — Site web

**2e édition — 13 octobre 2027 — Maison de la Radio, Paris**  
Site officiel du Grand Forum de l'Éducation, organisé par la Fondation AlphaOmega.

---

## Installation pas à pas (Windows 11 / PowerShell)

### Prérequis

1. **Node.js 20 ou supérieur** — Téléchargez-le ici : https://nodejs.org  
   Après installation, ouvrez PowerShell et vérifiez :
   ```powershell
   node --version
   # Doit afficher v20.x.x ou supérieur
   ```

2. **Yarn** (gestionnaire de paquets) — Installez-le via PowerShell :
   ```powershell
   npm install -g yarn
   ```

### Lancer le site en local

1. **Ouvrez PowerShell** et naviguez vers le dossier du projet :
   ```powershell
   cd C:\chemin\vers\le\dossier\du\projet
   ```

2. **Installez les dépendances** :
   ```powershell
   yarn install
   ```

3. **Lancez le serveur de développement** :
   ```powershell
   yarn dev
   ```

4. **Ouvrez votre navigateur** à l'adresse : [http://localhost:3000](http://localhost:3000)

> 💡 Le site se recharge automatiquement quand vous modifiez un fichier.

---

## Structure du projet

```
app/                      Pages et routes API
  page.tsx                Accueil
  programme/              Programme filtrable
  intervenants/           Intervenants (données d'exemple)
  infos-pratiques/        Lieu, transports, accessibilité
  edition-2026/           Bilan de la 1re édition
  faq/                    Questions fréquentes
  fondation/              Présentation de la Fondation
  contact/                Formulaire de contact
  inscription/            Formulaire d'inscription + confirmation
  mentions-legales/       RGPD, cookies, accessibilité
  admin/                  Panel admin (protégé par mot de passe)
  api/                    Routes backend (inscription, contact, export CSV, .ics)
components/               Composants réutilisables
lib/
  data.ts                 ⭐ DONNÉES D'EXEMPLE — modifier ici le programme, intervenants, FAQ
  fonts.ts                ⭐ POLICES — point unique de configuration
app/globals.css           ⭐ COULEURS — palette AlphaOmega, modifiable en un seul endroit
```

---

## Modifier le contenu

- **Programme / Intervenants / FAQ** : modifier `lib/data.ts`
- **Couleurs** : modifier les variables CSS dans `app/globals.css` (blocs `:root` et `.dark`)
- **Polices** : modifier `lib/fonts.ts` et `app/layout.tsx` (quand Owners Narrow Black et Arial-Grotesk seront disponibles)

---

## Choix d'accessibilité (RGAA / WCAG 2.2 AA)

Ce site a été conçu avec l'accessibilité comme priorité absolue :

- **HTML sémantique** : `<header>`, `<main>`, `<nav>`, `<footer>`, `<section>` avec rôles ARIA
- **Lien d'évitement** : "Aller au contenu principal" (visible au focus)
- **Navigation clavier complète** : focus visible sur tous les éléments interactifs (outline 3px)
- **Contrastes élevés** : palette AlphaOmega certifiée WCAG AAA (ratio ≥ 7:1)
- **Mode sombre** : conçu pour les yeux sensibles à la lumière (fond bleu-nuit doux)
- **Mode clair** : fond gris très clair, texte noir
- **`prefers-reduced-motion`** : toutes les animations sont désactivées si l'utilisateur le demande
- **Formulaires accessibles** : labels explicites, messages d'erreur clairs, `aria-describedby`
- **Alt sur les images** : textes alternatifs descriptifs
- **Pas de couleur seule** : l'information est toujours doublée par du texte ou une icône
- **Compteur à rebours** : `aria-live="polite"` + `role="timer"` pour les lecteurs d'écran

---

## Stratégie pour atteindre 2 000-3 000 présents

Le site est conçu pour maximiser le taux de conversion inscription → présence :

1. **Centralisation** : toutes les infos en un seul endroit (programme, lieu, transports, FAQ)
2. **Parcours d'inscription orienté présence** :
   - Choix des sessions → engagement personnalisé
   - Ajout au calendrier (.ics) dès la confirmation
   - Templates de rappels J-30, J-7, J-1, jour J (prêts dans `lib/data.ts`)
   - Mise en avant de l'arrivée tôt le matin
3. **Ciblage des nouveaux publics** :
   - Profil à l'inscription (étudiant, parent, citoyen, journaliste…)
   - Contenu personnalisé par public dans le programme (filtres)
   - Ton chaleureux, non institutionnel
4. **Partage** : bouton de partage natif (Web Share API) sur la page de confirmation
5. **Suivi** : panel admin avec stats par profil et export CSV pour piloter la campagne

---

## Panel d'administration

Accessible à `/admin` (protégé par authentification). Permet de :
- Voir la liste des inscriptions en temps réel
- Voir les stats par profil
- Exporter les inscriptions en CSV

---

## Technologies

Application web moderne construite et hébergée sur la plateforme Abacus AI.

---

*Projet réalisé dans le cadre des DC Playoffs B3 · J2 — Digital Campus*
