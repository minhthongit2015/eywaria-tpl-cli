import { describe, expect, it } from 'vitest';
import { CLI_COMMANDS, CliCoreService, pkgName, pkgVersion } from '@eywaria-tpl-cli/core';

describe('CliCoreService', () => {
  it('should answer ping so a connected server can prove the tool is alive', () => {
    expect(new CliCoreService().ping()).toBe('pong');
  });

  it('should report the identity the binary is published under', () => {
    const core = new CliCoreService();

    expect(core.getName()).toBe(pkgName);
    expect(core.getVersion()).toBe(pkgVersion);
  });

  it('should report the one command inventory the CLI registers', () => {
    expect(new CliCoreService().listCommands()).toEqual(CLI_COMMANDS);
  });

  it('should report the start time it was constructed with alongside that inventory', () => {
    const core = new CliCoreService(new Date('2026-01-01T00:00:00.000Z'));

    expect(core.getStatus()).toEqual({
      name: pkgName,
      version: pkgVersion,
      startedAt: '2026-01-01T00:00:00.000Z',
      commands: CLI_COMMANDS,
    });
  });
});
