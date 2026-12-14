import { Command } from 'commander';
import { cliCoreAPI } from '@eywaria-tpl-cli/core';
import { buildCommand, initCommand, listCommand, serveCommand } from './commands/index.js';

const program = new Command()
  .name(cliCoreAPI.getName())
  .version(cliCoreAPI.getVersion())
  .description('A TypeScript CLI application');

program.addCommand(initCommand);
program.addCommand(buildCommand);
program.addCommand(listCommand);
program.addCommand(serveCommand);

program.parse();
