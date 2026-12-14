import { resolveAppHome, type AppHome } from '@eywaria-libs/app-platform/home';

/**
 * This tool's folder in the Eywaria home, `~/.eywaria/<app-id>/` - the one place
 * an Eywaria app keeps files in the user profile. What a person keeps for this
 * tool goes here: their settings in `configFile`, anything rebuildable under
 * `cacheDir`. A project's own settings stay in the project, read by
 * `loadConfig` through cosmiconfig.
 *
 * The id is this template's name, which scaffolding rewrites to the project
 * name, so every generated tool gets its own folder. Resolved per call rather
 * than at import: nothing is created until `ensure` is called, and a test's
 * `EYWARIA_HOME` is read when it asks.
 */
export function appHome(): AppHome {
  return resolveAppHome('eywaria-tpl-cli');
}
