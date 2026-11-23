# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Operations (Cloudflare Pages)

Project: `impossi8le-portfolio`, live at `https://impossi8le-portfolio.pages.dev`.

### Deploy

```sh
npm run build                       # includes the contact-placeholder gate
npx wrangler pages deploy dist --project-name=impossi8le-portfolio --branch main
npm run smoke:agent                 # post-deploy: real question + refusal + canonical
```

**Trap 1 — `--branch main` is required.** A manual `wrangler pages deploy`
without it creates a **Preview** deployment (`https://<id>.impossi8le-portfolio.pages.dev`);
the production alias at `impossi8le-portfolio.pages.dev` does not change. Always pass
`--branch main` for production.

**Trap 2 — `wrangler kv key list` shows the local simulator unless you pass `--remote`.**
Without the flag it prints `[]` even when the deployed KV has keys, which once looked
like "the rate limiter never writes". Use:

```sh
npx wrangler kv key list --namespace-id=<id> --remote
npx wrangler kv key get "<key>" --namespace-id=<id> --remote
```

**Trap 3 — Cyrillic in `curl` from Git Bash on Windows is mojibake.** Send JSON bodies
from Node `fetch` (`npm run smoke:agent`) or with `curl --data-binary @body.json` from a
UTF-8 file. A mangled body looks like "the model refuses Russian questions".

### Publication gate

`npm run build` runs `scripts/check-contacts.mjs` first: it fails while
`CONTACT_TELEGRAM_URL`, `CONTACT_EMAIL` or the missing `public/resume.pdf` are
placeholders. `npm run build:test` skips the gate for e2e/Lighthouse builds and must
never be deployed. `npm run smoke:agent` checks the deployed host: one real question
(200, non-empty `sources`), one refusal phrase (200, no model call), and the homepage
canonical host.
