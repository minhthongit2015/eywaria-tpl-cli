import { cosmiconfig } from 'cosmiconfig';
import { z } from 'zod';
import { pkgName } from './pkg.js';

const configSchema = z.object({
  name: z.string().default('my-cli'),
  template: z.string().default('default'),
  outDir: z.string().default('dist'),
});

export type Config = z.infer<typeof configSchema>;

export async function loadConfig(): Promise<Config> {
  const explorer = cosmiconfig(pkgName);
  const result = await explorer.search();

  if (result?.config) {
    return configSchema.parse(result.config);
  }

  return configSchema.parse({});
}
