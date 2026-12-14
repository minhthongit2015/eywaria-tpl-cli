import type { Config } from './lib/config.js';

/** What the CLI reports about itself when the Eywaria server asks. */
export interface CliStatusSnapshot {
  name: string;
  version: string;
  startedAt: string;
  commands: readonly CliCommandSummary[];
}

/** One command, as data — the same list the `list` command prints. */
export interface CliCommandSummary {
  name: string;
  description: string;
}

/**
 * Every renderer-independent capability this CLI owns, as one contract.
 *
 * The commander entry reaches product behaviour only through the exported
 * instance of this interface, and the Eywarian API exposes that same instance
 * under its `core` branch — so `--help` and a remote capability read describe
 * the same tool.
 */
export interface CliCoreAPI {
  /** @eywariaEffect read */
  ping(): string;
  /** @eywariaEffect read */
  getName(): string;
  /** @eywariaEffect read */
  getVersion(): string;
  /** @eywariaEffect read */
  listCommands(): readonly CliCommandSummary[];
  /** @eywariaEffect read */
  loadConfig(): Promise<Config>;
  /** @eywariaEffect read */
  getStatus(): CliStatusSnapshot;
}
