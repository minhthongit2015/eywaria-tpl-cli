import { loadConfig } from './lib/config.js';
import { pkgName, pkgVersion } from './lib/pkg.js';
import type { Config } from './lib/config.js';
import type { CliCommandSummary, CliCoreAPI, CliStatusSnapshot } from './CliCoreAPI.js';

/**
 * The commands this CLI ships, named once.
 *
 * Declared here rather than derived from commander because the `list` command,
 * `--help`, and an Eywaria capability read must not be able to disagree about
 * what the tool can do. Add a command here and in `packages/cli` together.
 */
export const CLI_COMMANDS: readonly CliCommandSummary[] = [
  { name: 'init', description: 'Initialize a new project' },
  { name: 'build', description: 'Build the project' },
  { name: 'list', description: 'List available commands in a table' },
  { name: 'serve', description: 'Register with Eywaria and stay connected until interrupted' },
];

/** The one owner of the CLI's identity, its command inventory, and its config. */
export class CliCoreService implements CliCoreAPI {
  readonly #startedAt: Date;

  constructor(startedAt: Date = new Date()) {
    this.#startedAt = startedAt;
  }

  ping(): string {
    return 'pong';
  }

  getName(): string {
    return pkgName;
  }

  getVersion(): string {
    return pkgVersion;
  }

  listCommands(): readonly CliCommandSummary[] {
    return CLI_COMMANDS;
  }

  loadConfig(): Promise<Config> {
    return loadConfig();
  }

  getStatus(): CliStatusSnapshot {
    return {
      name: pkgName,
      version: pkgVersion,
      startedAt: this.#startedAt.toISOString(),
      commands: CLI_COMMANDS,
    };
  }
}

/** The one instance the commands and the Eywaria definition both read. */
export const cliCoreAPI: CliCoreAPI = new CliCoreService();
