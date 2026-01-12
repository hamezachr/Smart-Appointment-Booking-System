# User Stories & Acceptance Criteria

## Format
Chaque user story suit le format :
> **En tant que** [rôle], **je veux** [action], **afin de** [bénéfice]

---

## 👤 USER (Client) Stories

### US-1 : Créer un compte
**En tant qu'** utilisateur non inscrit, **je veux** créer un compte avec mon nom, email et mot de passe, **afin de** pouvoir réserver des rendez-vous.

**Critères d'acceptation :**
- ✅ Le formulaire contient les champs : nom, email, password, confirmation password
- ✅ La validation vérifie que l'email est unique
- ✅ Le mot de passe doit contenir au moins 6 caractères
- ✅ La confirmation de mot de passe doit correspondre
- ✅ Le mot de passe est hashé avec bcrypt
- ✅ Un message de succès s'affiche après inscription
- ✅ L'utilisateur est automatiquement connecté après inscription

---

### US-2 : Se connecter
**En tant qu'** utilisateur enregistré, **je veux** me connecter avec mon email et mot de passe, **afin d'** accéder à mon espace personnel.

**Critères d'acceptation :**
- ✅ Le formulaire contient les champs : email et password
- ✅ Un message d'erreur clair s'affiche si les identifiants sont incorrects
- ✅ L'utilisateur est redirigé vers son dashboard après connexion
- ✅ La session est maintenue via JWT
- ✅ Les comptes de démonstration sont affichés sur la page

---

### US-3 : Consulter les services disponibles
**En tant qu'** utilisateur, **je veux** voir la liste des services proposés avec leur durée et prix, **afin de** choisir celui qui me convient.

**Critères d'acceptation :**
- ✅ Tous les services actifs sont affichés
- ✅ Pour chaque service : nom, description, durée, prix
- ✅ L'interface est claire et attrayante
- ✅ Les services sont accessibles sans connexion (page d'accueil)

---

### US-4 : Réserver un rendez-vous
**En tant qu'** utilisateur connecté, **je veux** réserver un créneau pour un service choisi, **afin de** planifier mon rendez-vous.

**Critères d'acceptation :**
- ✅ L'utilisateur doit être connecté
- ✅ L'utilisateur choisit un service
- ✅ L'utilisateur choisit une date parmi les 7 prochains jours
- ✅ Les créneaux disponibles s'affichent pour la date choisie
- ✅ L'utilisateur peut ajouter une note optionnelle
- ✅ Un résumé de la réservation s'affiche avant confirmation
- ✅ La réservation crée un appointment avec status PENDING
- ✅ Le créneau devient indisponible après réservation
- ✅ Un message de succès s'affiche
- ✅ L'utilisateur est redirigé vers son dashboard

---

### US-5 : Voir mes rendez-vous
**En tant qu'** utilisateur connecté, **je veux** voir la liste de tous mes rendez-vous passés et à venir, **afin de** gérer mon planning.

**Critères d'acceptation :**
- ✅ Le dashboard affiche les rendez-vous à venir en premier
- ✅ Pour chaque rendez-vous : service, date, heure, statut
- ✅ Les statuts sont visuellement distincts (couleurs différentes)
- ✅ L'historique affiche les rendez-vous passés/annulés
- ✅ Des statistiques simples sont affichées (total, à venir, passés)

---

### US-6 : Annuler un rendez-vous
**En tant qu'** utilisateur, **je veux** annuler un rendez-vous à venir, **afin de** libérer le créneau.

**Critères d'acceptation :**
- ✅ Seuls les rendez-vous futurs peuvent être annulés
- ✅ Seuls les rendez-vous PENDING ou CONFIRMED peuvent être annulés
- ✅ Une confirmation est demandée avant l'annulation
- ✅ Le statut passe à CANCELLED
- ✅ Le créneau redevient disponible automatiquement
- ✅ Un message de confirmation s'affiche

---

### US-7 : Voir les détails d'un rendez-vous
**En tant qu'** utilisateur, **je veux** voir tous les détails d'un rendez-vous spécifique, **afin de** avoir toutes les informations.

**Critères d'acceptation :**
- ✅ Affichage du service, date, heure, durée, prix
- ✅ Affichage de la note si présente
- ✅ Affichage du statut actuel
- ✅ Affichage de la date de création
- ✅ Possibilité d'annuler si applicable
- ✅ Bouton de retour vers le dashboard

---

## 👨‍💼 ADMIN Stories

### US-8 : Accéder au tableau de bord admin
**En tant qu'** administrateur, **je veux** voir une vue d'ensemble de l'activité, **afin de** suivre les performances.

**Critères d'acceptation :**
- ✅ Affichage du nombre total de rendez-vous
- ✅ Affichage du nombre de rendez-vous en attente
- ✅ Affichage du nombre de rendez-vous confirmés aujourd'hui
- ✅ Affichage du revenu total
- ✅ Affichage des rendez-vous récents
- ✅ Liens rapides vers la gestion des créneaux et rendez-vous

---

### US-9 : Créer des créneaux horaires
**En tant qu'** administrateur, **je veux** créer des créneaux de disponibilité pour chaque service, **afin que** les utilisateurs puissent réserver.

**Critères d'acceptation :**
- ✅ Sélection du service
- ✅ Sélection de la date
- ✅ Définition de l'heure de début et de fin
- ✅ Création automatique de tous les créneaux selon la durée du service
- ✅ Affichage du nombre de créneaux qui seront créés
- ✅ Message de confirmation après création

---

### US-10 : Voir tous les créneaux
**En tant qu'** administrateur, **je veux** voir tous les créneaux par date, **afin de** vérifier les disponibilités.

**Critères d'acceptation :**
- ✅ Filtrage par date
- ✅ Pour chaque créneau : service, heure, statut (disponible/réservé)
- ✅ Indication visuelle claire du statut
- ✅ Affichage du nombre de créneaux par date

---

### US-11 : Voir tous les rendez-vous
**En tant qu'** administrateur, **je veux** voir tous les rendez-vous du système, **afin de** les gérer.

**Critères d'acceptation :**
- ✅ Affichage de tous les rendez-vous
- ✅ Pour chaque rendez-vous : utilisateur, service, date, heure, statut
- ✅ Filtrage par statut (Tous, Pending, Confirmed, Rejected, Cancelled)
- ✅ Recherche par nom ou email d'utilisateur
- ✅ Affichage du nombre de rendez-vous par statut

---

### US-12 : Accepter/Refuser un rendez-vous
**En tant qu'** administrateur, **je veux** accepter ou refuser les demandes de rendez-vous, **afin de** valider les réservations.

**Critères d'acceptation :**
- ✅ Boutons "Confirmer" et "Refuser" sur les rendez-vous PENDING
- ✅ Le statut passe à CONFIRMED ou REJECTED
- ✅ Si rejeté, le créneau redevient disponible
- ✅ Affichage d'un message de confirmation
- ✅ Mise à jour en temps réel de l'affichage

---

### US-13 : Annuler un rendez-vous confirmé
**En tant qu'** administrateur, **je veux** annuler un rendez-vous confirmé en cas de besoin, **afin de** gérer les imprévus.

**Critères d'acceptation :**
- ✅ Bouton "Annuler" sur les rendez-vous CONFIRMED
- ✅ Confirmation avant annulation
- ✅ Le statut passe à CANCELLED
- ✅ Le créneau redevient disponible
- ✅ Message de confirmation

---

## 🔒 SÉCURITÉ Stories

### US-14 : Protection des routes
**En tant que** système, **je veux** protéger les routes sensibles, **afin d'** empêcher les accès non autorisés.

**Critères d'acceptation :**
- ✅ Les routes /dashboard, /book, /appointments nécessitent une connexion
- ✅ Les routes /admin nécessitent le rôle ADMIN
- ✅ Redirection vers /auth/login si non connecté
- ✅ Redirection vers /dashboard si utilisateur normal essaie d'accéder /admin

---

### US-15 : Prévention du double booking
**En tant que** système, **je veux** empêcher deux réservations sur le même créneau, **afin d'** éviter les conflits.

**Critères d'acceptation :**
- ✅ Contrainte d'unicité sur timeSlotId dans Appointment
- ✅ Utilisation de transaction Prisma pour atomic check
- ✅ Message d'erreur clair si créneau déjà réservé
- ✅ Vérification que le créneau est encore disponible avant création

---

## Résumé

| Catégorie | Nombre de Stories |
|-----------|------------------|
| USER (Client) | 7 stories |
| ADMIN | 6 stories |
| SÉCURITÉ | 2 stories |
| **TOTAL** | **15 stories** |

Toutes les user stories incluent des critères d'acceptation clairs et testables, conformément aux principes DSDM.
