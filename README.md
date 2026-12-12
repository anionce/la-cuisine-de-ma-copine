# La cuisine de ma copine

A small shared cookbook and shopping list for two (or a few) people who cook together. The interface is in Catalan.

## Features

- **Shared recipe book**: title, photo, ingredients, written steps and an optional voice note (up to 90 seconds) explaining the recipe.
- **External recipes and favourites**: a recipe can just be a link to a page found online, and any recipe can be marked as a favourite and filtered on its own.
- **"Què cuino avui?" ideas**: pick the ingredients you have, how much time you have and a main ingredient (pasta, rice, lentils…). It suggests ingredients as you type, ranks your own recipes by how few ingredients you are missing and adds built-in ideas, each with its own steps.
- **Shared shopping list**: everyone in the kitchen sees the same list in real time. Each item links to the Bonpreu online shop: to the exact product when one is saved, otherwise to a search.
- **Usual products**: keep a list of the things you always buy and tap "S'acaba" when one runs low to send it to the shopping list. Ticking it off on the list marks it as restocked, and each usual product can keep a link to its exact Bonpreu product.
- **Kitchens and invites**: sign in with Google, create a kitchen and share its invite code; whoever enters the code joins the same kitchen.
- **Read-only admin**: a user whose uid has a document in the `admins` collection can list every kitchen and browse it without being able to change anything. An admin who also belongs to a kitchen can switch between it and the others. Admin documents are created by hand in the Firebase console; the app never writes them.

Bonpreu has no public API, so the app keeps its own list and only links out to their shop.

The app can be added to a phone's home screen: it ships a web manifest and a home screen icon.

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS v4, lucide-react icons
- React Router, zustand
- Firebase Authentication (Google) and Cloud Firestore. Photos and voice notes are stored as compressed data URLs inside Firestore, so no Cloud Storage bucket (or paid plan) is needed.
- Vitest, Testing Library, jsdom, oxlint

## Project structure

```
src/
  components/   UI pieces grouped by area (auth, layout, recipes, shopping, ui, decor)
  demo/         Sample data for the public demo
  hooks/        React hooks: auth, kitchen context, data sync, voice recording
  lib/          Pure logic and data access (suggestions, text matching, forms, repositories)
  pages/        One component per route
  store/        zustand store with the kitchen's live data
  test/         Test setup, factories and render helpers
firestore.rules Security rules: only kitchen members can read or write its data
```

Data access goes through a small `KitchenRepository` interface with two implementations: Firestore (`lib/firestoreRepository.ts`) and `localStorage` (`lib/localRepository.ts`). The local one is used automatically when no Firebase config is present, which is handy for development and is what the tests use.

## Getting started

```bash
npm install
npm run dev
```

Without a `.env` file the app runs in local mode and keeps everything in the browser.

To share data between devices:

1. Create a Firebase project and add a web app.
2. Enable **Authentication → Google** and **Cloud Firestore**.
3. Copy `.env.example` to `.env` and fill it with the web app config.
4. Publish `firestore.rules` with `firebase deploy --only firestore:rules`.
5. Add your deploy domain to the authorized domains in Firebase Authentication.

The project includes a `netlify.toml` for deploying on Netlify as a single-page app.

## Public demo

`npm run build:demo` builds the app without Firebase or login and fills the browser storage with sample recipes, pantry items and a shopping list. On Netlify, set `BUILD_SCRIPT=build:demo` on the demo site.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Typecheck and build for production |
| `npm run dev:demo` | Start the dev server with sample data |
| `npm run build:demo` | Build the public demo |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | Run the TypeScript compiler |
| `npm run lint` | Run oxlint |
| `npm test` | Run the test suite once |
| `npm run test:watch` | Run tests in watch mode |

## Testing

Tests use Vitest with Testing Library in jsdom. Pure logic in `src/lib` has unit tests, and the main flows (adding and editing recipes, ideas, shopping list and usual products) have component tests written from the user's point of view. Tests never touch Firebase: they run against the local repository.
