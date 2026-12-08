// Generates `static/usage.yaml` from the inputs in `action.yaml`.
// `pnpm build:readme` injects the result into README.md as the Usage section.
// The version is a template variable that inject-markdown fills in from `package.json`.

import { readFile, writeFile } from 'node:fs/promises';

import { parse } from 'yaml';

const actionUrl = new URL('../action.yaml', import.meta.url);
const usageUrl = new URL('../static/usage.yaml', import.meta.url);

/**
 * @param {unknown} value - the input's default, if any.
 * @returns {string}
 */
function formatDefault(value) {
    if (value === undefined || value === null || value === '') return "''";
    const text = String(value);
    return /^[\w.-]+$/.test(text) ? text : `'${text.replaceAll("'", "''")}'`;
}

/**
 * @param {string} name - the input's name.
 * @param {{ description?: string, default?: unknown }} input - the input's definition from `action.yaml`.
 * @returns {string[]}
 */
function formatInput(name, input) {
    const description = (input.description ?? '').trimEnd();
    const comments = description ? description.split('\n').map((line) => `    # ${line}`.trimEnd()) : [];
    return [...comments, `    ${name}: ${formatDefault(input.default)}`];
}

async function main() {
    const action = parse(await readFile(actionUrl, 'utf8'));
    const inputs = Object.entries(action.inputs ?? {}).map(([name, input]) => formatInput(name, input).join('\n'));
    const lines = ['- uses: streetsidesoftware/cspell-action@v{@ pkg.version @}', '  with:', inputs.join('\n\n')];
    await writeFile(usageUrl, lines.join('\n') + '\n');
}

await main();
