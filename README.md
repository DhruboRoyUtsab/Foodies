# NextLevel Food (Foodies)

A recipe-sharing web app built with **Next.js 14 (App Router)** and **React 18** — browse meals shared by the community and share your own, complete with an image upload.

Data is stored in a local **SQLite** database accessed directly from server components via `better-sqlite3`. Meal sharing uses a **server action** with `useFormState`.

## Requirements

- Node.js 18.17+ (required by Next.js 14)

## Setup

```bash
$ npm install
```

The SQLite database (`meals.db`) is included in the repo and already seeded with 7 sample meals. To rebuild it from scratch:

```bash
# delete meals.db first, then:
$ node initdb.js
```

`initdb.js` creates the `meals` table and inserts the sample meals (images for them live in `public/images/`).

## Running

```bash
# development — http://localhost:3000
$ npm run dev

# production
$ npm run build
$ npm run start

# lint (ESLint, next config)
$ npm run lint
```

## Pages

| Route                 | Description                                                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `/`                   | Landing page with an image slideshow and links to the community and meals                                                        |
| `/meals`              | All shared meals in a grid. Fetching is deliberately slowed (~2s) in `lib/meal.js` to demo streaming with a `<Suspense>` fallback |
| `/meals/[mealSlug]`   | Meal details with per-page metadata via `generateMetadata`; unknown slugs hit the custom `not-found` page                        |
| `/meals/share`        | "Share your favorite meal" form (client component + server action)                                                               |
| `/community`          | Static community page                                                                                                            |

## Sharing a meal

The form on `/meals/share` posts to the `ShareMeal` server action (`lib/actions.js`), which:

1. Validates the fields (all text fields required, email must contain `@`, image required) — invalid input returns `{ message: "Invalid input." }` rendered via `useFormState`
2. Sanitizes `instructions` with `xss`
3. Slugifies the title and writes the uploaded image to `public/images/<slug>.<ext>`
4. Inserts the meal into SQLite, revalidates `/meals`, and redirects there

## Data layer

`lib/meal.js` runs `better-sqlite3` queries directly in server code:

- `getMeals()` — all meals
- `getMeal(slug)` — one meal by slug
- `saveMeal(meal)` — image save + insert (used by the server action)

Table schema (see `initdb.js`): `id`, `slug` (unique), `title`, `image`, `summary`, `instructions`, `creator`, `creator_email`.

## Project structure

```
app/                     # App Router pages (layout, home, meals, share, community, not-found/error)
components/
├── images/              # homepage slideshow
├── main-header/         # header + nav
└── meals/               # meal grid/items, image picker, form submit button
lib/
├── actions.js           # "use server" actions (ShareMeal)
└── meal.js              # better-sqlite3 data access
assets/                  # static icons (imported via next/image)
public/images/           # served meal images + uploads land here
initdb.js                # creates + seeds meals.db (CommonJS, run manually)
```

## Notes

- Path alias `@/*` → project root (see `jsconfig.json`).
- User-uploaded images are written to `public/images/` at runtime; in production this only works when the app runs from a writable, persistent filesystem.
- There is no auth — `creator` / `creator_email` are taken from the form as-is.
- `initdb.js` uses CommonJS (`require`) while the app code uses ES modules; it's a standalone helper, run it directly with `node initdb.js`.
