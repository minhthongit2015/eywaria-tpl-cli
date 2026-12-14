import { Command } from 'commander';
import Table from 'cli-table3';
import { cliCoreAPI, logger } from '@eywaria-tpl-cli/core';

export const listCommand = new Command('list')
  .description('List available commands in a table')
  .action(() => {
    const table = new Table({ head: ['Command', 'Description'] });

    // The inventory comes from `core`, not a second array here: `list`, `--help`,
    // and an Eywaria capability read must not be able to disagree.
    for (const command of cliCoreAPI.listCommands()) {
      table.push([command.name, command.description]);
    }

    logger.info('Available commands:');
    console.log(table.toString());
  });
