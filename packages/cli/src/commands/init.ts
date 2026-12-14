import { Command } from 'commander';
import { input, select } from '@inquirer/prompts';
import ora from 'ora';
import { logger } from '@eywaria-tpl-cli/core';
import { delay } from '@eywaria-libs/time-utils';

export const initCommand = new Command('init')
  .description('Initialize a new project')
  .option('-n, --name <name>', 'project name')
  .option('-t, --template <template>', 'template to use')
  .action(async (options) => {
    try {
      const name =
        options.name ??
        (await input({
          message: 'Project name:',
          default: 'my-project',
        }));

      const template =
        options.template ??
        (await select({
          message: 'Select template:',
          choices: [
            { name: 'Default', value: 'default' },
            { name: 'Minimal', value: 'minimal' },
            { name: 'Full', value: 'full' },
          ],
        }));

      const spinner = ora('Creating project...').start();

      // Simulate async work (e.g. writing config/template files)
      await delay(1000);

      spinner.stop();
      logger.success(`Project "${name}" created with template "${template}"`);
    } catch (error) {
      // Example error path: prompt cancellation or a failed project-creation
      // step both surface here so the CLI exits non-zero instead of hanging
      // or silently succeeding.
      logger.error(
        `Failed to create project: ${error instanceof Error ? error.message : String(error)}`,
      );
      process.exitCode = 1;
    }
  });
