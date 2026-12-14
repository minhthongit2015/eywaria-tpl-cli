import { describe, expect, it } from 'vitest';
import { eywarianId } from '@eywaria/eywarian-core';
import { cliCoreAPI } from '@eywaria-tpl-cli/core';
import {
  cliEywarianAPI,
  cliEywarianDef,
  cliEywarianRuntimeSummary,
} from '@eywaria-tpl-cli/eywarian';

describe('cliEywarian definition', () => {
  it('should declare a stable id and a described identity', () => {
    expect(cliEywarianDef.id).toBe(eywarianId(cliEywarianRuntimeSummary.id));
    expect(cliEywarianDef.info.name).toBeTruthy();
    expect(cliEywarianDef.info.description).toBeTruthy();
  });

  it('should hand the server the same API object the definition carries', () => {
    expect(cliEywarianDef.api).toBe(cliEywarianAPI);
    expect(cliEywarianAPI.core.ping()).toBe('pong');
  });

  it('should advertise the same commands the tool actually offers', () => {
    expect(cliEywarianAPI.core.listCommands()).toEqual(cliCoreAPI.listCommands());
  });
});
