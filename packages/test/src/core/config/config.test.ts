import { describe, it, expect } from 'vitest';
import { loadConfig } from '@eywaria-tpl-cli/core';

describe('config', () => {
  it('should load default config when no config file exists', async () => {
    const config = await loadConfig();
    expect(config.name).toBe('my-cli');
    expect(config.template).toBe('default');
    expect(config.outDir).toBe('dist');
  });
});
