import { Command } from 'commander';
import { bootstrapEywariaClient } from '@eywaria-tpl-cli/client';
import { logger } from '@eywaria-tpl-cli/core';
import { cliEywarianDef } from '@eywaria-tpl-cli/eywarian';

/**
 * Registers this tool with Eywaria and stays connected until interrupted.
 *
 * A CLI is short-lived, so connecting on every invocation would spend a
 * handshake to run a command that finishes in milliseconds. Being addressable
 * is its own mode instead: run `serve` when the platform should be able to
 * drive the tool, and every other command stays offline.
 */
export const serveCommand = new Command('serve')
  .description('Register with Eywaria and stay connected until interrupted')
  .action(async () => {
    const handle = await bootstrapEywariaClient(cliEywarianDef);
    logger.success(`Registered as ${cliEywarianDef.id}. Press Ctrl+C to disconnect.`);

    const shutdown = async (signal: NodeJS.Signals): Promise<void> => {
      logger.info(`Received ${signal}, disconnecting`);
      await handle.dispose();
      process.exit(0);
    };

    process.on('SIGINT', () => void shutdown('SIGINT'));
    process.on('SIGTERM', () => void shutdown('SIGTERM'));
  });
