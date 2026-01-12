# Smart Appointment Booking System 📅

> **Un système de réservation moderne et efficace développé avec la méthodologie DSDM (Dynamic Systems Development Method)**

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.18-2D3748)](https://www.prisma.io/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)](https://www.docker.com/)

---

## 📋 Table des Matières

1. [Vue d'ensemble](#-vue-densemble)
2. [Fonctionnalités](#-fonctionnalités)
3. [Stack Technique](#️-stack-technique)
4. [Prérequis](#-prérequis)
5. [Installation](#-installation)
6. [Configuration](#️-configuration)
7. [Lancement](#-lancement)
8. [Utilisation](#-utilisation)
9. [Architecture](#️-architecture)
10. [Documentation DSDM](#-documentation-dsdm)
11. [API Reference](#-api-reference)
12. [Tests](#-tests)
13. [Déploiement](#-déploiement)
14. [Troubleshooting](#-troubleshooting)
15. [Contribution](#-contribution)
16. [License](#-license)

---

## 🎯 Vue d'ensemble

**Smart Appointment Booking System** est une application web complète permettant à des utilisateurs de réserver des rendez-vous en ligne et à des administrateurs de gérer efficacement les disponibilités et les réservations.

### Problématique Résolue

- ❌ **Avant** : Gestion manuelle via téléphone/email, double réservations fréquentes, temps de gestion élevé
- ✅ **Après** : Réservations automatisées 24/7, zéro double booking garanti, gain de temps de 70%

### Développé avec DSDM

Ce projet suit rigoureusement la méthodologie DSDM (Dynamic Systems Development Method), une approche Agile structurée qui garantit :
- 📦 Livraison à temps avec scope variable (MoSCoW)
- 🎯 Focus continu sur les besoins métier
- ♻️ Développement itératif et incrémental
- 🔒 Qualité jamais compromise

---

## ✨ Fonctionnalités

### Pour les Utilisateurs (Clients)

- 🔐 **Authentification sécurisée** : Inscription et connexion avec NextAuth
- 📋 **Consultation des services** : Voir tous les services disponibles avec prix et durée
- 📅 **Réservation simplifiée** : Parcours en 3 étapes (Service → Date/Heure → Confirmation)
- 👀 **Gestion des rendez-vous** : Dashboard personnel avec tous les RDV à venir et passés
- ✖️ **Annulation facile** : Annuler un rendez-vous futur en un clic
- 📝 **Notes personnalisées** : Ajouter des notes lors de la réservation
- 📊 **Statistiques personnelles** : Vue d'ensemble de l'activité

### Pour les Administrateurs

- 📊 **Dashboard complet** : KPIs temps réel (total RDV, pending, confirmés aujourd'hui, revenu)
- ➕ **Création de créneaux en masse** : Générer automatiquement des slots selon la durée du service
- ✅ **Validation des demandes** : Accepter ou refuser les réservations en attente
- 🔍 **Filtrage avancé** : Par statut (Pending/Confirmed/Rejected/Cancelled)
- 🔎 **Recherche** : Par nom ou email d'utilisateur
- 📈 **Suivi du revenu** : Calcul automatique du CA généré
- 🗓️ **Visualisation par date** : Voir tous les créneaux et réservations d'une date

### Sécurité & Fiabilité

- 🚫 **Prévention du double booking** : Contrainte unique DB + transaction Prisma atomique
- 🔒 **Routes protégées** : Middleware avec vérification de rôle (USER/ADMIN)
- 🛡️ **Mot de passe hashé** : Utilisation de bcrypt (10 rounds)
- ✅ **Validation stricte** : Côté client ET serveur avec Zod
- 🔐 **JWT sécurisés** : Sessions gérées via NextAuth

---

## 🛠️ Stack Technique

### Frontend
- **Next.js 14** : Framework React avec App Router
- **TypeScript 5.5** : Type-safety et DX améliorée
- **TailwindCSS 3.4** : Styling moderne et responsive
- **NextAuth v5** : Authentification et gestion des sessions
- **date-fns** : Manipulation et formatage des dates
- **clsx** : Gestion conditionnelle des classes CSS

### Backend
- **Next.js API Routes** : Backend serverless
- **Prisma 5.18** : ORM modern avec migrations
- **Zod 3.23** : Validation de schémas TypeScript-first
- **bcryptjs** : Hashing des mots de passe

### Base de Données
- **MySQL 8.0** : Base de données relationnelle robuste
- **Prisma Client** : Query builder type-safe

### Infrastructure
- **Docker Compose** : Orchestration des conteneurs
- **Adminer** : Interface de gestion de la DB

### Dev Tools
- **ESLint** : Linting du code
- **TypeScript** : Compilation et vérification de types
- **Git** : Versioning

---

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** : Version 18.x ou supérieure
   ```bash
   node --version  # Doit afficher v18.x.x ou plus
   ```

- **npm** : Version 9.x ou supérieure (inclus avec Node.js)
   ```bash
   npm --version  # Doit afficher 9.x.x ou plus
   ```

- **Docker Desktop** : Pour l'orchestration de MySQL
   ```bash
   docker --version  # Doit afficher 20.x.x ou plus
   docker-compose --version
   ```

- **Git** : Pour cloner le repository
   ```bash
   git --version
   ```

---

## 🚀 Installation

### 1. Cloner le repository

```bash
git clone <url-du-repo>
cd appointment-booking-system
```

### 2. Installer les dépendances

```bash
npm install
```

Cette commande installe tous les packages nécessaires :
- Next.js et React
- Prisma et Prisma Client
- NextAuth et dépendances auth
- TailwindCSS et plugins
- TypeScript et types
- Et toutes les autres dépendances listées dans `package.json`

---

## ⚙️ Configuration

### 1. Variables d'environnement

Copier le fichier exemple et le renommer :

```bash
cp .env.example .env
```

Éditer `.env` et configurer les variables :

```env
# Database - Configuration MySQL
DATABASE_URL="mysql://appuser:apppassword@localhost:3306/appointment_booking"

# NextAuth - Sécurité
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="votre-secret-super-securise-minimum-32-caracteres"

# Email (Optionnel - Nodemailer)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@GMAIL.COM"
SMTP_PASSWORD="SMTP_PASSWORD"
SMTP_FROM="your-email@GMAIL.COM"

# Application
APP_NAME="Smart Appointment Booking"
APP_URL="http://localhost:3000"
```

> ⚠️ **Important** : Générer un secret sécurisé pour `NEXTAUTH_SECRET` :
> ```bash
> openssl rand -base64 32
> ```

### 2. Démarrer la base de données

Lancer les conteneurs Docker (MySQL + Adminer) :

```bash
docker-compose up -d
```

Vérifier que les conteneurs tournent :

```bash
docker-compose ps
```

Vous devriez voir :
- `appointment-booking-mysql` : running sur port 3306
- `appointment-booking-adminer` : running sur port 8080

Accéder à Adminer pour vérifier la DB : [http://localhost:8080](http://localhost:8080)
- Système : MySQL
- Serveur: mysql
- Utilisateur : appuser
- Mot de passe : apppassword
- Base de données : appointment_booking

### 3. Configurer Prisma

Générer le client Prisma et exécuter les migrations :

```bash
# Générer le client Prisma
npx prisma generate

# Créer les tables dans la DB
npx prisma migrate dev --name init

# Peupler la DB avec des données de test
npm run db:seed
```

La commande seed créera :
- ✅ 1 compte administrateur : `admin@example.com` / `Admin123!`
- ✅ 2 comptes utilisateurs : `user@example.com` / `User123!` et `marie@example.com` / `User123!`
- ✅ 3 services : Consultation Médicale (30min, 50€), Coaching (60min, 80€), Formation (120min, 150€)
- ✅ Créneaux horaires pour les 7 prochains jours (9h-17h, jours ouvrés)
- ✅ Quelques rendez-vous d'exemple dans différents statuts

---

## 🎬 Lancement

### Mode Développement

Démarrer le serveur de développement Next.js :

```bash
npm run dev
```

L'application sera accessible sur : **http://localhost:3000**

Hot reload activé : les modifications sont reflétées automatiquement.

### Autres Commandes Utiles

```bash
# Build de production
npm run build

# Démarrer en mode production (après build)
npm start

# Linting du code
npm run lint

# Ouvrir Prisma Studio (interface DB graphique)
npm run db:studio

# Exécuter uniquement le seed (re-peupler)
npm run db:seed
```

---

## 📖 Utilisation

### Premier Pas : Découverte

1. Ouvrir **http://localhost:3000**
2. Explorer la landing page
3. Voir les services proposés

### Parcours Utilisateur

#### 1. Créer un compte

- Cliquer sur **"Inscription"** dans la navbar
- Remplir le formulaire :
  - Nom complet
  - Email
  - Mot de passe (min 6 caractères)
  - Confirmation du mot de passe
- Cliquer sur **"Créer mon compte"**
- ✅ Vous êtes automatiquement connecté et redirigé vers le dashboard

#### 2. Réserver un rendez-vous

- Depuis le dashboard, cliquer sur **"Nouveau rendez-vous"** ou **"Réserver"** dans la navbar
- **Étape 1** : Choisir un service (ex: Consultation Médicale)
- **Étape 2** : Sélectionner une date parmi les 7 prochains jours, puis choisir un créneau disponible
- **Étape 3** : Réviser le récapitulatif, ajouter une note optionnelle, puis confirmer
- ✅ Le rendez-vous est créé avec le statut **PENDING** (en attente de confirmation admin)

#### 3. Gérer mes rendez-vous

- Accéder au **Dashboard** (`/dashboard`)
- Voir :
  - Statistiques : Total, À venir, Passés
  - Liste des rendez-vous à venir avec toutes les infos
  - Historique des passés/annulés
- Cliquer sur **"Détails"** pour voir un rendez-vous spécifique
- Cliquer sur **"Annuler"** pour annuler un RDV futur

### Parcours Administrateur

#### 1. Se connecter en tant qu'admin

- Utiliser les identifiants : `admin@example.com` / `Admin123!`
- Vous êtes redirigé vers `/admin` (dashboard admin)

#### 2. Dashboard Admin

- Voir les KPIs :
  - Total des rendez-vous
  - En attente de validation
  - Confirmés aujourd'hui
  - Revenu total généré
- Accès rapide à :
  - Gestion des créneaux
  - Gestion des rendez-vous

#### 3. Créer des créneaux

- Aller dans **"Créneaux"** (`/admin/slots`)
- Cliquer sur **"+ Créer des créneaux"**
- Sélectionner :
  - Service (ex: Consultation Médicale)
  - Date
  - Heure de début (ex: 09:00)
  - Heure de fin (ex: 17:00)
- Cliquer sur **"Créer les créneaux"**
- ✅ Les créneaux sont créés automatiquement selon la durée du service (toutes les 30 min pour Consultation)

#### 4. Gérer les rendez-vous

- Aller dans **"Rendez-vous"** (`/admin/appointments`)
- Utiliser les filtres de statut : Tous / En attente / Confirmés / Refusés / Annulés
- Rechercher par nom ou email d'utilisateur
- Pour les rendez-vous **PENDING** :
  - Cliquer sur **"✓ Confirmer"** pour accepter
  - Cliquer sur **"✗ Refuser"** pour refuser
- Pour les rendez-vous **CONFIRMED** :
  - Cliquer sur **"Annuler"** si nécessaire

---

## 🏗️ Architecture

### Structure du Projet

```
appointment-booking-system/
├── prisma/
│   ├── schema.prisma          # Modèle de base de données
│   └── seed.ts                # Script de peuplement
├── src/
│   ├── app/
│   │   ├── api/               # API Routes
│   │   │   ├── auth/
│   │   │   │   ├── [...nextauth]/
│   │   │   │   └── register/
│   │   │   ├── appointments/
│   │   │   ├── services/
│   │   │   └── slots/
│   │   ├── admin/             # Pages admin
│   │   │   ├── appointments/
│   │   │   ├── slots/
│   │   │   └── page.tsx
│   │   ├── auth/              # Pages authentification
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── book/              # Page de réservation
│   │   ├── dashboard/         # Dashboard utilisateur
│   │   ├── appointments/      # Détails rendez-vous
│   │   ├── layout.tsx         # Layout principal
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Styles globaux
│   ├── components/            # Composants réutilisables
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── Navbar.tsx
│   │   └── Providers.tsx
│   ├── lib/                   # Utilitaires
│   │   ├── auth.ts            # Configuration NextAuth
│   │   ├── prisma.ts          # Client Prisma singleton
│   │   └── email.ts           # Configuration Nodemailer
│   ├── types/                 # Types TypeScript
│   │   └── next-auth.d.ts
│   └── middleware.ts          # Protection des routes
├── docs/                      # Documentation DSDM
│   ├── 01-dsdm-explanation.md
│   ├── 02-moscow-prioritization.md
│   ├── 03-user-stories.md
│   ├── 04-dsdm-phases.md
│   ├── 05-iteration-plan.md
│   └── presentation-outline.md
├── docker-compose.yml         # Orchestration Docker
├── .env.example               # Template variables d'env
├── package.json               # Dépendances et scripts
├── tsconfig.json              # Configuration TypeScript
├── tailwind.config.ts         # Configuration TailwindCSS
├── next.config.js             # Configuration Next.js
└── README.md                  # Ce fichier
```

### Flux de Données

```
┌──────────────┐
│   Browser    │
└──────┬───────┘
       │
       ↓ HTTP Request
┌──────────────────────┐
│   Next.js Frontend   │
│  (Pages + Components)│
└──────┬───────────────┘
       │
       ↓ API Call
┌──────────────────────┐
│  Next.js API Routes  │
│  (Backend Logic)     │
└──────┬───────────────┘
       │
       ↓ Prisma Query
┌──────────────────────┐
│   Prisma ORM         │
└──────┬───────────────┘
       │
       ↓ SQL
┌──────────────────────┐
│   MySQL Database     │
└──────────────────────┘
```

### Modèle de Données

Voir `prisma/schema.prisma` pour le schéma complet.

Entités principales :
- **User** : Utilisateurs (clients et admins)
- **Service** : Services proposés
- **TimeSlot** : Créneaux horaires disponibles
- **Appointment** : Rendez-vous (lie User, Service, TimeSlot)

Relations clés :
- Un **Appointment** référence un **TimeSlot** unique (contrainte UNIQUE)
- Un **TimeSlot** appartient à un **Service**
- Un **Appointment** est créé par un **User**

---

## 📚 Documentation DSDM

Ce projet suit la méthodologie **DSDM (Dynamic Systems Development Method)**.

Toute la documentation DSDM se trouve dans le dossier `/docs` :

1. **[01-dsdm-explanation.md](./docs/01-dsdm-explanation.md)**
   - Explication de la méthodologie DSDM
   - Les 8 principes fondamentaux
   - Avantages et différences avec Scrum

2. **[02-moscow-prioritization.md](./docs/02-moscow-prioritization.md)**
   - Tableau MoSCoW complet (43 fonctionnalités)
   - Must Have (13), Should Have (10), Could Have (10), Won't Have (10)
   - Stratégie de livraison par itération

3. **[03-user-stories.md](./docs/03-user-stories.md)**
   - 15 user stories complètes
   - 7 pour les utilisateurs, 6 pour les admins, 2 pour la sécurité
   - Critères d'acceptation détaillés pour chaque story

4. **[04-dsdm-phases.md](./docs/04-dsdm-phases.md)**
   - Application des 6 phases DSDM au projet
   - Pre-Project, Feasibility, Foundations, Exploration, Deployment, Post-Project
   - Livrables et critères de qualité

5. **[05-iteration-plan.md](./docs/05-iteration-plan.md)**
   - Plan détaillé des 3 itérations de développement
   - Itération 1 : MVP Core (3-4j)
   - Itération 2 : UX Utilisateur (3-4j)
   - Itération 3 : Fonctionnalités Admin (3-4j)

6. **[presentation-outline.md](./docs/presentation-outline.md)**
   - Présentation PowerPoint complète (12 slides)
   - Contenu de chaque slide
   - Speaker notes détaillées
   - Questions anticipées et réponses

---

## 🔌 API Reference

### Authentication

**POST** `/api/auth/register`
- Inscription d'un nouvel utilisateur
- Body: `{ name, email, password }`
- Response: `{ user, message }`

**NextAuth** `/api/auth/[...nextauth]`
- Gestion NextAuth (login, logout, session)

### Services

**GET** `/api/services`
- Liste tous les services disponibles
- Response: `{ services: Service[] }`

### Time Slots

**GET** `/api/slots?date=YYYY-MM-DD&serviceId=xxx`
- Récupère les créneaux disponibles
- Query params : `date` (optionnel), `serviceId` (optionnel)
- Response: `{ slots: TimeSlot[] }`

**POST** `/api/slots` (Admin uniquement)
- Créer un nouveau créneau
- Body: `{ serviceId, startAt, endAt }`
- Response: `{ slot, message }`

### Appointments

**GET** `/api/appointments`
- Liste les rendez-vous (filtrés selon le rôle)
- Users : seulement leurs RDV
- Admins : tous les RDV
- Query params : `status` (optionnel), `userId` (optionnel, admin only)
- Response: `{ appointments: Appointment[] }`

**POST** `/api/appointments`
- Créer un rendez-vous (booking)
- Body: `{ serviceId, timeSlotId, note? }`
- Response: `{ appointment, message }`
- ⚠️ Double-booking prevention via transaction

**GET** `/api/appointments/:id`
- Détails d'un rendez-vous spécifique
- Response: `{ appointment: Appointment }`

**PATCH** `/api/appointments/:id`
- Mettre à jour le statut d'un rendez-vous
- Body: `{ status: 'CONFIRMED' | 'REJECTED' | 'CANCELLED' }`
- Users : peuvent seulement CANCELLED leurs propres RDV futurs
- Admins : peuvent CONFIRMED/REJECTED/CANCELLED
- Response: `{ appointment, message }`

---

## 🧪 Tests

### Tests Manuels Recommandés

#### Test du Double-Booking Prevention

1. Ouvrir deux fenêtres de navigateur (ou utiliser mode incognito)
2. Se connecter avec deux comptes différents
3. Tenter de réserver le **même créneau**
4. ✅ Un seul doit réussir, l'autre doit recevoir une erreur

#### Test du Workflow Complet

1. **User Flow**
   - [ ] Inscription réussie
   - [ ] Login automatique après inscription
   - [ ] Voir les services
   - [ ] Réserver un RDV
   - [ ] Voir le RDV dans dashboard (status PENDING)
   - [ ] Accéder aux détails du RDV
   - [ ] Annuler le RDV

2. **Admin Flow**
   - [ ] Login admin
   - [ ] Dashboard affiche les KPIs corrects
   - [ ] Créer 10 créneaux en 1 minute
   - [ ] Voir les créneaux créés
   - [ ] Filtrer les RDV par statut
   - [ ] Rechercher un RDV par nom
   - [ ] Confirmer un RDV PENDING
   - [ ] Vérifier que le slot devient indisponible

### Tests Automatisés (TODO)

Ajouter des tests avec Jest :
```bash
npm test
```

Tests à implémenter :
- API routes unitaires
- Protection middleware
- Logique double-booking
- Validation Zod
- Composants React (React Testing Library)

---

## 🚀 Déploiement

### Prérequis pour Production

- **Serveur Node.js** (VPS, Cloud, etc.)
- **Base de données MySQL** (distant, pas Docker)
- **Variables d'environnement** sécurisées

### Build de Production

```bash
# Build l'application
npm run build

# Démarrer en production
npm start
```

### Déploiement sur Vercel (Recommandé)

1. Push le code sur GitHub
2. Connecter le repo à Vercel
3. Configurer les variables d'environnement dans Vercel Dashboard
4. Déployer automatiquement

> ⚠️ **Note** : Pour Vercel, utiliser PlanetScale ou MySQL distant (pas Docker local)

### Docker Production (Optionnel)

Créer un `Dockerfile` pour l'app Next.js et l'ajouter au `docker-compose.yml`.

---

## 🐛 Troubleshooting

### Problème : `npm install` échoue

**Solution** :
```bash
# Nettoyer le cache npm
npm cache clean --force

# Supprimer node_modules et package-lock.json
rm -rf node_modules package-lock.json

# Réinstaller
npm install
```

### Problème : Base de données inaccessible

**Solution** :
```bash
# Vérifier que les conteneurs tournent
docker-compose ps

# Redémarrer les conteneurs
docker-compose down
docker-compose up -d

# Vérifier les logs
docker-compose logs mysql
```

### Problème : Prisma migration échoue

**Solution** :
```bash
# Reset la DB (ATTENTION: perte de données)
npx prisma migrate reset

# Ou manuellement
npx prisma migrate dev --name init
```

### Problème : Page blanche après login

**Causes possibles** :
1. `NEXTAUTH_SECRET` manquant ou invalide
2. `NEXTAUTH_URL` incorrect

**Solution** :
```bash
# Régénérer NEXTAUTH_SECRET
openssl rand -base64 32

# Vérifier .env
NEXTAUTH_URL="http://localhost:3000"  # Doit correspondre au port
```

### Problème : Double booking fonctionne pas

**Vérification** :
1. La contrainte `@@unique([timeSlotId])` existe dans `schema.prisma`
2. Les migrations ont été exécutées
3. La transaction Prisma est utilisée lors du booking

### Problème : Styles TailwindCSS ne s'appliquent pas

**Solution** :
```bash
# Redémarrer le serveur de dev
# Ctrl+C puis
npm run dev
```

---

## 👥 Contribution

Les contributions sont les bienvenues !

### Process

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

### Guidelines

- Suivre les conventions TypeScript et ESLint
- Écrire des commits clairs et descriptifs
- Ajouter des tests si applicable
- Mettre à jour la documentation si nécessaire

---

## 📄 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

## 🙏 Remerciements

- **Next.js Team** pour l'excellent framework
- **Prisma Team** pour l'ORM moderne
- **NextAuth** pour la solution d'authentification
- **TailwindCSS** pour le système de design
- **DSDM Consortium** pour la méthodologie

---

## 📞 Support

Pour toute question ou problème :

- 📧 Email : [votre-email@example.com]
- 💬 Issues : [GitHub Issues](lien-vers-issues)
- 📖 Documentation : [/docs](./docs)

---

## 🎓 Contexte Académique

Ce projet a été développé dans le cadre d'un exercice pratique sur la méthodologie DSDM (Dynamic Systems Development Method). Il sert à la fois de :

1. **Démonstration technique** d'une stack moderne (Next.js, Prisma, MySQL)
2. **Application pratique de DSDM** avec documentation complète
3. **Projet portfolio** illustrant les best practices de développement

**Objectifs pédagogiques atteints** :
- ✅ Compréhension approfondie de DSDM
- ✅ Application de MoSCoW prioritization
- ✅ Développement itératif et incrémental
- ✅ Gestion de projet Agile structuré
- ✅ Full-stack development avec technologies modernes

---

**Fait avec ❤️ et DSDM**
