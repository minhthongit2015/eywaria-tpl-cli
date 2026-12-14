import { materializeAPI } from '@eywaria/eywaria-core/communication/api';
import { cliCoreAPI, type CliCoreAPI } from '@eywaria-tpl-cli/core';

/**
 * The contract this CLI exposes to the Eywaria ecosystem through `eywarian.api`.
 *
 * Core-owned capabilities live on the short `core` branch and are the *same*
 * instance the commands read — the proxy wraps it rather than reimplementing
 * it, so `--help` and a remote capability read describe the same tool.
 */
export interface CliEywarianAPI {
  core: CliCoreAPI;
}

/*
  materializeAPI, not APIProxy.wrap: this definition is registered across LiteRPC, whose walk reads
  a value's own enumerable properties only. A class instance keeps
  its methods on a prototype, so `APIProxy.wrap` publishes an api that arrives empty — it registers,
  resolves, and offers nothing, with nothing reporting it. See `eywaria/technical-docs/architecture/
  live-objects-over-literpc.md`.
*/
export const cliEywarianAPI = materializeAPI<CliEywarianAPI>({
  core: cliCoreAPI,
});
