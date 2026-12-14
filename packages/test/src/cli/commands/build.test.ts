import { describe, it, expect, vi, afterEach } from 'vitest';
import { buildCommand } from '@eywaria-tpl-cli/cli/commands';

describe('buildCommand', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('builds the project in the given mode', async () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

    await buildCommand.parseAsync(['--mode', 'development'], { from: 'user' });

    const output = logSpy.mock.calls.flat().join(' ');
    expect(output).toContain('development');
  });

  it('logs a watch message when --watch is passed', async () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

    await buildCommand.parseAsync(['--watch'], { from: 'user' });

    const output = logSpy.mock.calls.flat().join(' ');
    expect(output).toContain('Watching for changes');
  });
});
