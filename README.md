# Portfolio Backend

API NestJS pour la gestion du contenu d'un portfolio (projets, compétences, expériences, formations, témoignages, formulaire de contact), construite en **Clean Architecture**.

## Stack

- [NestJS](https://nestjs.com/) 10
- [Prisma](https://www.prisma.io/) + PostgreSQL
- Auth admin par JWT (Passport)
- Validation via `class-validator` / `class-transformer`
- Documentation auto-générée avec Swagger (OpenAPI)

## Architecture

Chaque module métier (`src/modules/<nom>`) est découpé en trois couches, avec des dépendances qui ne pointent que vers l'intérieur :

```
domain/            <- entités & interfaces de repository (ports). Aucune dépendance externe.
application/       <- cas d'usage (use-cases) + DTOs. Dépend uniquement de domain/.
infrastructure/    <- implémentations concrètes : Prisma (persistence) et HTTP (controllers, presenters).
```

- **domain** : entités immuables (getters uniquement) et interfaces (`XxxRepository`) représentant des ports. Aucun import de NestJS/Prisma.
- **application** : orchestre la logique métier via des use-cases injectés avec les ports du domaine (jamais une implémentation concrète). Contient aussi les DTOs de requête (validation d'entrée).
- **infrastructure** : adapte le monde extérieur au domaine — `persistence/` implémente les ports avec Prisma, `http/` expose des controllers REST et des presenters (formatage de sortie).

Le principe d'inversion de dépendance est appliqué via des tokens d'injection (`Symbol`) déclarés dans `domain/repositories/*.repository.ts` et fournis dans le `*.module.ts` de chaque module :

```ts
{ provide: PROJECT_REPOSITORY, useClass: PrismaProjectRepository }
```

Un socle commun (`src/shared/`) fournit les briques transverses : `PrismaService`, exceptions de domaine génériques (`EntityNotFoundException`, `EntityConflictException`, `UnauthorizedDomainException`), pagination, guard JWT, filtre d'exceptions et intercepteur de réponse.

## Modules

| Module | Lecture | Écriture |
|---|---|---|
| `auth` | — | `POST /auth/login` |
| `projects` | publique | admin (JWT) |
| `skills` | publique | admin (JWT) |
| `experiences` | publique | admin (JWT) |
| `education` | publique | admin (JWT) |
| `testimonials` | publique (approuvés uniquement) | admin (JWT) |
| `contact` | admin (JWT) | publique (soumission du formulaire) |

## Démarrage

```bash
cp .env.example .env
# renseigner DATABASE_URL et JWT_SECRET dans .env

npm install
npm run prisma:migrate      # crée les tables en base
npm run prisma:seed         # crée un compte admin (SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD)
npm run start:dev
```

L'API est servie sur `http://localhost:3000/api`, la documentation Swagger sur `http://localhost:3000/api/docs`.

## Démarrage avec Docker

```bash
docker compose up --build
```

Ceci démarre un conteneur PostgreSQL et l'API (les migrations Prisma sont appliquées automatiquement au démarrage du conteneur `api`). L'API est ensuite servie sur `http://localhost:3000/api`.

Pour créer le compte admin une fois les conteneurs démarrés :

```bash
docker compose exec api npm run prisma:seed
```

Les variables d'environnement (`JWT_SECRET`, `POSTGRES_PASSWORD`, `SEED_ADMIN_EMAIL`, ...) peuvent être surchargées via un fichier `.env` à la racine du projet (lu automatiquement par Docker Compose) ; voir `.env.example` pour la liste complète.

## Scripts utiles

```bash
npm run build            # compilation TypeScript
npm run lint              # ESLint
npm run test               # tests unitaires
npm run test:e2e           # tests end-to-end
npm run prisma:studio      # explorer la base via Prisma Studio
```

## Authentification admin

1. `POST /api/auth/login` avec `{ "email": "...", "password": "..." }` renvoie un `accessToken` (JWT).
2. Utiliser ce token en en-tête `Authorization: Bearer <token>` sur les routes d'écriture (POST/PATCH/DELETE) des modules de contenu.
