// Generates `static/usage.yaml` from the inputs in `action.yaml`.
// `pnpm build:readme` injects the result into README.md as the Usage section.
// The version is a template variable that inject-markdown fills in from `package.json`.

import { readFile, writeFile } from 'node:fs/promises';

import { parse } from 'yaml';

interface ActionInput {
    description?: string;
    default?: unknown;
}

interface ActionDefinition {
    inputs?: Record<string, ActionInput>;
}

const actionUrl = new URL('../action.yaml', import.meta.url);
const usageUrl = new URL('../static/usage.yaml', import.meta.url);

if (import.meta.main) {
    await writeFile(usageUrl, formatUsage(await readFile(actionUrl, 'utf8')));
}

/**
 * Formats the inputs of an action definition as a `uses:` step with every input set to its default.
 * @param actionYaml - the content of `action.yaml`.
 * @returns the YAML for `static/usage.yaml`.
 */
export function formatUsage(actionYaml: string): string {
    const action: ActionDefinition = parse(actionYaml);
    const inputs = Object.entries(action.inputs ?? {}).map(([name, input]) => formatInput(name, input));
    const lines = ['- uses: streetsidesoftware/cspell-action@v{@ pkg.version @}', '  with:', inputs.join('\n\n')];
    return lines.join('\n') + '\n';
}

function formatInput(name: string, input: ActionInput): string {
    const description = (input.description ?? '').trimEnd();
    const comments = description ? description.split('\n').map((line) => `    # ${line}`.trimEnd()) : [];
    return [...comments, `    ${name}: ${formatDefault(input.default)}`].join('\n');
}

function formatDefault(value: unknown): string {
    if (value === undefined || value === null || value === '') return "''";
    const text = String(value);
    return /^[\w.-]+$/.test(text) ? text : `'${text.replaceAll("'", "''")}'`;
}
