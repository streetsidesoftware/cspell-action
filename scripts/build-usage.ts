// Generates `static/usage.yaml` from the inputs in `action.yaml`.
// `pnpm build:readme` injects the result into README.md as the Usage section.
// The version is a template variable that inject-markdown fills in from `package.json`.

import { readFile, writeFile } from 'node:fs/promises';

import { formatUsage } from './format-usage.ts';

const actionUrl = new URL('../action.yaml', import.meta.url);
const usageUrl = new URL('../static/usage.yaml', import.meta.url);

await writeFile(usageUrl, formatUsage(await readFile(actionUrl, 'utf8')));
