import { describe, expect, it } from 'vitest';
import { CLI_COMMANDS } from '@eywaria-tpl-cli/core';
import {
  buildCommand,
  initCommand,
  listCommand,
  serveCommand,
} from '@eywaria-tpl-cli/cli/commands';

/**
 * The registered commands and the inventory `core` publishes are two lists that
 * must never diverge — `--help`, `list`, and an Eywaria capability read all
 * claim to describe the same tool.
 */
describe('command inventory', () => {
  const registered = [initCommand, buildCommand, listCommand, serveCommand];

  it('should register exactly the commands core advertises', () => {
    expect(registered.map((command) => command.name()).sort()).toEqual(
      CLI_COMMANDS.map((command) => command.name).sort(),
    );
  });

  it('should give every registered command a description', () => {
    for (const command of registered) expect(command.description()).toBeTruthy();
  });
});
