import { Command } from 'commander';
import ora from 'ora';
import { logger } from '@eywaria-tpl-cli/core';
import { delay } from '@eywaria-libs/time-utils';

export const buildCommand = new Command('build')
  .description('Build the project')
  .option('-w, --watch', 'watch mode')
  .option('-m, --mode <mode>', 'build mode', 'production')
  .action(async (options) => {
    const spinner = ora(`Building in ${options.mode} mode...`).start();

    // Simulate async work
    await delay(1500);

    spinner.stop();
    logger.success(`Build complete (${options.mode})`);

    if (options.watch) {
      logger.info('Watching for changes...');
    }
  });
