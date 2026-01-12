# MoSCoW Prioritization - Smart Appointment Booking System

## Qu'est-ce que MoSCoW ?

MoSCoW est une technique de priorisation utilisée dans DSDM pour classer les exigences en quatre catégories :
- **M** - Must Have (Doit avoir)
- **S** - Should Have (Devrait avoir)
- **C** - Could Have (Pourrait avoir)
- **W** - Won't Have (N'aura pas - cette fois)

---

## 🔴 MUST HAVE (Exigences Essentielles)

### Fonctionnalités de base sans lesquelles le système ne peut pas fonctionner

| ID | Fonctionnalité | Justification |
|----|---------------|--------------|
| M1 | Inscription et connexion utilisateur | Base de tout système avec comptes |
| M2 | Gestion des rôles (USER/ADMIN) | Séparation des permissions essentielles |
| M3 | Création de services | Sans services, pas de réservations possibles |
| M4 | Création de créneaux horaires par l'admin | Nécessaire pour avoir des disponibilités |
| M5 | Consultation des créneaux disponibles | Les utilisateurs doivent voir les disponibilités |
| M6 | Réservation d'un rendez-vous | Fonctionnalité principale du système |
| M7 | Prévention du double booking | Contrainte d'unicité critique |
| M8 | Visualisation de mes rendez-vous | Les utilisateurs doivent voir leurs réservations |
| M9 | Annulation de rendez-vous | Flexibilité nécessaire pour les utilisateurs |
| M10 | Tableau de bord admin | L'admin doit pouvoir gérer le système |
| M11 | Accepter/Refuser les rendez-vous (admin) | Contrôle essentiel pour l'admin |
| M12 | Base de données MySQL avec Prisma | Infrastructure de données |
| M13 | Docker Compose pour développement local | Facilite le déploiement et les tests |

---

## 🟠 SHOULD HAVE (Importantes mais pas critiques)

### Fonctionnalités importantes qui améliorent significativement l'expérience

| ID | Fonctionnalité | Justification |
|----|---------------|--------------|
| S1 | Filtrage des rendez-vous par statut | Améliore la gestion pour l'admin |
| S2 | Recherche de rendez-vous par utilisateur | Facilite la recherche pour l'admin |
| S3 | Affichage des statistiques (KPIs) | Vue d'ensemble utile pour l'admin |
| S4 | Notes optionnelles sur les rendez-vous | Communication utile entre client et admin |
| S5 | Filtrage des créneaux par service | Améliore l'expérience utilisateur |
| S6 | Libération automatique du créneau à l'annulation | Gestion intelligente des disponibilités |
| S7 | Validation côté serveur ET client | Meilleure UX et sécurité |
| S8 | Messages d'erreur clairs et informatifs | Guide l'utilisateur efficacement |
| S9 | Interface responsive (mobile-friendly) | Accès depuis tous les appareils |
| S10 | Loading states et feedback visuel | Améliore l'expérience utilisateur |

---

## 🟡 COULD HAVE (Souhaitables si le temps le permet)

### Fonctionnalités qui ajoutent de la valeur mais ne sont pas prioritaires

| ID | Fonctionnalité | Justification |
|----|---------------|--------------|
| C1 | Notifications email automatiques | Rappels utiles mais pas essentiels |
| C2 | Vue calendrier visuelle | Plus agréable mais pas nécessaire |
| C3 | Export des rendez-vous en PDF | Pratique mais secondaire |
| C4 | Gestion de plusieurs administrateurs | Utile pour grandes organisations |
| C5 | Historique complet des modifications | Audit trail nice-to-have |
| C6 | Récurrence de créneaux (hebdomadaire) | Facilite la création mais contournable |
| C7 | Notifications SMS | Canal supplémentaire non essentiel |
| C8 | Système de rappels automatiques | Amélioration mais pas critique |
| C9 | Profil utilisateur avec photo | Personnalisation agréable |
| C10 | Dashboard avec graphiques | Visualisation avancée |

---

## ⚪ WON'T HAVE (Exclu pour cette version)

### Fonctionnalités explicitement exclues de cette itération

| ID | Fonctionnalité | Raison de l'exclusion |
|----|---------------|---------------------|
| W1 | Paiement en ligne intégré | Complexité et intégration tierce |
| W2 | Multi-langue (FR/EN/ES...) | Temps de développement important |
| W3 | Système de fidélité/points | Hors scope initial |
| W4 | Visioconférence intégrée | Integration complexe, hors scope |
| W5 | Application mobile native | Nécessite stack technique différent |
| W6 | Intégration Google Calendar | API externe, complexité additionnelle |
| W7 | Chat en temps réel | Fonctionnalité avancée, hors scope |
| W8 | Système de notation/avis | Fonctionnalité sociale non prioritaire |
| W9 | Multi-tenant (plusieurs organisations) | Architecture complexe, hors scope |
| W10 | IA pour suggestions de créneaux | Fonctionnalité avancée, hors scope |

---

## Résumé de la Priorisation

```
MUST HAVE    : 13 fonctionnalités (65% de l'effort)
SHOULD HAVE  : 10 fonctionnalités (25% de l'effort)
COULD HAVE   : 10 fonctionnalités (10% de l'effort)
WON'T HAVE   : 10 fonctionnalités (0% pour cette version)
```

## Stratégie de Livraison

### Itération 1 (MVP)
- Tous les **MUST HAVE** (M1-M13)
- Focus sur les fonctionnalités de base fonctionnelles

### Itération 2 (Amélioration)
- Ajout des **SHOULD HAVE** (S1-S10)
- Amélioration de l'UX et des fonctionnalités de gestion

### Itération 3 (Polissage)
- Sélection de **COULD HAVE** selon le temps disponible
- Focus sur la valeur ajoutée maximale

Les **WON'T HAVE** sont reportés à une version future ou abandonnés selon les retours utilisateurs.
