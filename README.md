# Halftold

_Movies, badly told._

A browser game: a film gets explained in the dumbest possible way, and you guess which one it is.

> "Old woman tells a story about jewelry. Everyone knows how it ends." → _Titanic_

<picture>
	<source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/landing-dark.png" />
	<img alt="Halftold landing page" src="docs/screenshots/landing-light.png" />
</picture>

## How it plays

- One film, three descriptions. The dumbest comes first, the last one is almost a giveaway.
- Every wrong guess reveals the next description. Three wrong guesses and the round is lost. You can give up any time.
- Points: **100 / 60 / 30** depending on which description you guessed on, otherwise 0.
- Streak, best streak and total score are kept in `localStorage`.
- After each round you can copy a spoiler-free result to paste into chat.

<picture>
	<source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/play-dark.png" />
	<img alt="A round in progress: first guess wrong, second description revealed" src="docs/screenshots/play-light.png" />
</picture>

<picture>
	<source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/result-dark.png" />
	<img alt="Round won on the second description, ticket stamped Admit one" src="docs/screenshots/result-light.png" />
</picture>

Concept, design notes and roadmap (German): [docs/konzept.md](docs/konzept.md).

## Stack

- SvelteKit + Svelte 5, TypeScript, Tailwind CSS 4
- Deployed to Cloudflare Workers (`wrangler.jsonc`)
- No backend. Movies live in [`src/lib/data/movies.ts`](src/lib/data/movies.ts), game logic in [`src/lib/game.svelte.ts`](src/lib/game.svelte.ts)

## Development

```sh
bun install
bun run dev
```

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `bun run dev`       | Dev server                          |
| `bun run check`     | Type check                          |
| `bun run lint`      | Prettier + ESLint                   |
| `bun run test:unit` | Vitest                              |
| `bun run test:e2e`  | Playwright                          |
| `bun run build`     | Production build                    |
| `bun run preview`   | Run the build locally with Wrangler |

### Adding movies

Each entry in `movies.ts` has an `id`, `title`, `year` and three `descriptions`, dumbest first. A good bad description is technically correct but stresses the wrong thing, sounds bored rather than like a riddle, and names no characters or actors before description 3.

### Screenshots

The images above come from [`scripts/screenshots.ts`](scripts/screenshots.ts). With the dev server running:

```sh
bun scripts/screenshots.ts http://localhost:5173
```

## Deploy

```sh
bun run build
bunx wrangler deploy
```
