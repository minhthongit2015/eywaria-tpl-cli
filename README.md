# CLI App Template

A TypeScript CLI with Commander.js, interactive prompts, and styled output, scaffolded as a
five-package Eywarian workspace.

```
pnpm install
pnpm dev -- init   # Run a command in dev mode
pnpm typecheck && pnpm lint && pnpm format:check && pnpm test && pnpm build
pnpm start -- --help
```

## Packages

| Package | Owns |
| --- | --- |
| `cli` | Commander wiring, the subcommands, the shipped binary, the tsup bundle |
| `core` | Config loading, the app home, package metadata, logging, and `cliCoreAPI` |
| `eywarian` | `defineEywarian`, the materialized API the Eywaria server reaches, and this app’s handle on the ecosystem (agents, brains, tools, peers) |
| `client` | Eywaria transport, connection lifecycle, and definition registration |
| `test` | Every test in the workspace; no production package ships its own |

### One command inventory

`CLI_COMMANDS` in `packages/core/src/CliCoreService.ts` is the single list. `list` prints it,
`--help` is built from the commands registered against it, and `eywarian.api.core.listCommands()`
returns it — a test in `packages/test` fails if the registered set and the published set diverge.
Add a command to `packages/cli/src/commands/` and to `CLI_COMMANDS` in the same edit.

### Being addressable is its own mode

A CLI is short-lived, so connecting to Eywaria on every invocation would spend a handshake on a
command that finishes in milliseconds. `cli serve` registers the definition and stays connected
until interrupted; every other command runs offline.

```bash
pnpm start -- serve   # register with Eywaria, Ctrl+C to disconnect
```

### Where the tool keeps its files

A project's settings live in the project: `loadConfig` searches for a cosmiconfig file
(`.<name>rc`, a `package.json` key, …) from the working directory up. Anything the tool keeps
**per person** — their own settings, a cache, history — goes in its folder of the Eywaria home,
never in a `~/.<tool>` folder of its own:

```ts
import { appHome } from '@eywaria-tpl-cli/core';

const home = appHome(); // ~/.eywaria/eywaria-tpl-cli
home.configFile; // ~/.eywaria/eywaria-tpl-cli/config.json — the person's settings
home.ensure('cache'); // creates ~/.eywaria/eywaria-tpl-cli/cache — safe to delete
```

The app id is the project name, which scaffolding writes in. `@eywaria-libs/app-platform`
resolves the folder, and `EYWARIA_HOME` (an absolute path) moves the whole home — every test that
touches it sets that to a temporary directory. The standard is `technical-docs/app-platform.md` in
the Pandora container.

## Layout

```
tsconfig.base.json       # Shared compiler options, extended by each package
eslint.config.mjs        # The one flat ESLint config; `pnpm lint` runs `eslint .` here
.prettierrc / .prettierignore
packages/
├── core/src/
│   ├── index.ts             # Barrel
│   ├── CliCoreAPI.ts        # The capability contract
│   ├── CliCoreService.ts    # The implementation, CLI_COMMANDS, and the exported instance
│   ├── lib/{appHome.ts,config.ts,pkg.ts}
│   └── utils/logger.ts
├── cli/src/
│   ├── index.ts             # Commander setup
│   └── commands/            # One file per command, plus the barrel
├── eywarian/src/{CliEywarianAPI.ts,cliEywarian.ts}
├── client/src/bootstrapEywariaClient.ts
└── test/src/{core,cli,eywarian,client}/
```

Only `packages/cli` emits. The others' `main`/`types` point at `./src/index.ts`, and the CLI's tsup
config lists them in `noExternal` so they are bundled at build time — Node's ESM loader cannot
execute raw `.ts` through a workspace symlink. `@eywaria-libs/*` export their source under the
`development` condition, so the typecheck (`customConditions`), `pnpm dev` (`--conditions`) and the
bundle (`esbuildOptions`) each resolve that condition.

Linting and formatting are owned once at the root, with the toolchain declared once in the root
`package.json`. Only `build`, `typecheck`, and `test` fan out per package, and every root script
filters to `@eywaria-tpl-cli/*`: a bare `pnpm -r` from a generated project would fan out across
the whole Pandora container.

## Adding a command

1. Create `packages/cli/src/commands/my-command.ts` exporting a `Command`.
2. Re-export it from `packages/cli/src/commands/index.ts` and add it in `packages/cli/src/index.ts`.
3. Add it to `CLI_COMMANDS` in `packages/core/src/CliCoreService.ts` — the inventory test fails
   otherwise, which is the point.

## After scaffolding

Scaffolding rewrites package `"name"` fields but not the binary name. Before publishing, rename the
`bin` key in `packages/cli/package.json`:

```diff
-"bin": { "my-cli": "dist/index.js" },
+"bin": { "your-cli-name": "dist/index.js" },
```

The CLI's `.name()` and its cosmiconfig namespace both read the package name at runtime through
`packages/core/src/lib/pkg.ts`, so nothing else needs editing.

> ⚠️ **Unverified: `pkg.ts` in the unbundled path.** `findPackageJson` walks up from its own file
> until it finds _any_ `package.json`. In the shipped binary that walk starts inside
> `packages/cli/dist` and correctly finds the CLI's manifest. Consumed unbundled — running
> `packages/core` directly — it finds `packages/core/package.json` instead and reports the core
> package's name and version. If `pkgName`/`pkgVersion` are ever read outside the bundled CLI, give
> `pkg.ts` an explicit path rather than letting the walk decide.

## Registering with Eywaria

An Eywaria server admits only programs someone registered, and this one is a **standalone**
eywarian: it runs on its own and signs in as itself, with an API key of its own. Its eywarian id is
the id its definition declares (`eywarian:<id>`), chosen once and never reused.

It is declared in `eywaria.registration.json` at this project's root — set `eywarianId` to its
definition's id when you rename it. A key is never copied by hand:

- **Locally**, the development Eywaria server applies every manifest of the container on start;
  after a database reset, a main-store switch, or a new manifest, run
  `devhub run @eywaria/registry-cli eywaria-registry -- apply`. Its key is written to
  `~/.eywaria/<id>/keys/<server>.json` (one per server and main store), where
  `signInEywarianWithApiKey` (`@eywaria/eywaria-client/node`) finds it for the server it dials.
- **Anywhere else**, run `eywaria-registry apply --endpoint <wss url> --keys-out <dir>` signed in with
  your own key, and give the process the key written to `<dir>/<id>.json` as `EYWARIA_API_KEY` with
  `EYWARIA_TENANT_ID` and `EYWARIA_SECURITY_DOMAIN_ID` — or register it on the console's Eywarians
  page.

Unregistered, it is refused at sign-in with `EYWARIAN_NOT_REGISTERED`; it never signs in as a
person or with the server's shared development key.

## Users, permissions and data from Eywaria

Once it connects, Eywaria is its user system too; it writes none of it. Declare who may do what in an
access manifest on its definition (`defineAccessManifest`, `access:`) — protected operations are
refused by the server before they reach it — read who called with `currentCaller()` and
`caller.can(...)` instead of keeping a user table, and ask its one store for tables,
`(await eywaria.store()).table(name, spec)`, a person's own data in their store,
`eywaria.store({ for: currentCaller() })`, kept in this eywarian's custody. Its users are managed on the Eywaria console at
`/eywarians/eywarian:<id>/users`; build an access page of its own only when that is not enough. The
guide, with worked examples: `eywaria/technical-docs/best-practices/eywarian-authoring.md` in the
Pandora container.
