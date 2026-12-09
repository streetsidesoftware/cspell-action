// Generates `public-examples/usage.yaml` from the inputs in `action.yaml`.
// `pnpm build:readme` formats the result with prettier and injects it into README.md as the Usage section.
// The version is a template variable that inject-markdown fills in from `package.json`.

import { readFile, writeFile } from 'node:fs/promises';

import { Document, Pair, parse, Scalar, YAMLMap, YAMLSeq } from 'yaml';

interface ActionInput {
    description?: string;
    default?: unknown;
}

interface ActionDefinition {
    inputs?: Record<string, ActionInput>;
}

const actionUrl = new URL('../action.yaml', import.meta.url);
const usageUrl = new URL('../public-examples/usage.yaml', import.meta.url);

if (import.meta.main) {
    await writeFile(usageUrl, buildUsage(await readFile(actionUrl, 'utf8')));
}

/**
 * Builds a workflow step that uses the action. Each input is set to its default, with its description as a comment
 * above it.
 * @param actionYaml - the content of `action.yaml`.
 * @returns the YAML for `public-examples/usage.yaml`, which prettier formats afterward.
 */
export function buildUsage(actionYaml: string): string {
    const action: ActionDefinition = parse(actionYaml);
    const inputs = new YAMLMap();
    inputs.items = Object.entries(action.inputs ?? {}).map(([name, input], index) =>
        createInputPair(name, input, index > 0),
    );
    const step = new YAMLMap();
    step.add(new Pair('uses', 'streetsidesoftware/cspell-action@v{@ pkg.version @}'));
    step.add(new Pair('with', inputs));
    const steps = new YAMLSeq();
    steps.add(step);
    return new Document(steps).toString({ lineWidth: 0 });
}

function createInputPair(name: string, input: ActionInput, spaceBefore: boolean): Pair {
    const key = new Scalar(name);
    key.spaceBefore = spaceBefore;
    const description = input.description?.trimEnd();
    if (description) {
        key.commentBefore = description
            .split('\n')
            .map((line) => ` ${line}`)
            .join('\n');
    }
    return new Pair(key, new Scalar(input.default ?? ''));
}
