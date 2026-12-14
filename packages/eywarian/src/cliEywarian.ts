import { defineEywarian } from '@eywaria/eywarian-core';
import { cliEywarianAPI, type CliEywarianAPI } from './CliEywarianAPI.js';
import { describeEcosystem } from './ecosystemDemo.js';
import { setEcosystem } from './cliEywarianEcosystem.js';

export interface CliEywarianPrivateFields {
  templateId: string;
}

export const cliEywarianRuntimeSummary = {
  id: 'eywaria-tpl-cli',
  name: 'CLI App',
  description: 'Command-line tool exposed to the Eywaria ecosystem through its core API.',
} as const;

export const cliEywarianDef = defineEywarian<CliEywarianPrivateFields, CliEywarianAPI>({
  id: cliEywarianRuntimeSummary.id,
  info: {
    name: cliEywarianRuntimeSummary.name,
    description: cliEywarianRuntimeSummary.description,
  },
  privateFields: {
    templateId: cliEywarianRuntimeSummary.id,
  },
  api: cliEywarianAPI,
  /*
    Which hook an Eywarian implements is decided by **who registers it**, not by whether it runs in a
    browser. This app registers itself through its client, so the runtime that resolves the entity is
    the server, across LiteRPC — and a context cannot make that trip: `entityMap` is a `Map`,
    which LiteRPC refuses with its path (`LITE_RPC_UNSUPPORTED_VALUE`), so the activation fails
    rather than handing over a context that only looks right.

    `handleActivate(context)` is for a definition the server's own assembly imports and resolves
    in-process. Then, and only then, wrap the context: `new EywarianContextController(context)`.
  */
  async handleClientActivate(eywaria) {
    setEcosystem(eywaria);
    // Delete this line; it is here so the first run prints proof the ecosystem is reachable.
    console.log('cliEywarian activated —', await describeEcosystem(eywaria));
  },
  taskHandler: {
    async handle(task) {
      return {
        type: 'text',
        data: `${cliEywarianRuntimeSummary.id} received task: ${task.id}`,
      };
    },
  },
});
