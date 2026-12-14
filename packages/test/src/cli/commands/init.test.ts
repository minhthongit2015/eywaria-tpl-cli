import { describe, it, expect, vi, afterEach } from 'vitest';
import { initCommand } from '@eywaria-tpl-cli/cli/commands';

describe('initCommand', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('creates a project using the provided name and template', async () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

    await initCommand.parseAsync(['--name', 'demo-app', '--template', 'minimal'], {
      from: 'user',
    });

    const output = logSpy.mock.calls.flat().join(' ');
    expect(output).toContain('demo-app');
    expect(output).toContain('minimal');
    expect(process.exitCode).not.toBe(1);
  });
});
