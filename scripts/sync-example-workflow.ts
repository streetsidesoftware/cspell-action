// Updates the action versions in `public-examples/workflow.yaml` to match `.github/workflows/spellcheck.yaml`.
// Dependabot keeps `spellcheck.yaml` current, but it doesn't update files outside `.github/workflows`.
// The example is written by hand; this script changes only the ref after `@` in its `uses:` values, and the comment
// after the ref, such as the version that goes with a SHA.
// cspell-action is skipped: the example's version is a template variable that inject-markdown fills in.

import { readFile, writeFile } from 'node:fs/promises';

import type { Document, Scalar } from 'yaml';
import { isScalar, parseDocument, visit } from 'yaml';

const sourceUrl = new URL('../.github/workflows/spellcheck.yaml', import.meta.url);
const exampleUrl = new URL('../public-examples/workflow.yaml', import.meta.url);

const cspellAction = 'streetsidesoftware/cspell-action';

if (import.meta.main) {
    const [sourceYaml, exampleYaml] = await Promise.all([readFile(sourceUrl, 'utf8'), readFile(exampleUrl, 'utf8')]);
    await writeFile(exampleUrl, syncActionRefs(exampleYaml, sourceYaml));
}

/**
 * Copies the action refs from the source workflow into the example workflow.
 * @param exampleYaml - the content of `public-examples/workflow.yaml`.
 * @param sourceYaml - the content of `.github/workflows/spellcheck.yaml`.
 * @returns the example with each action's ref and its comment set to the source's. Prettier formats it afterward.
 */
export function syncActionRefs(exampleYaml: string, sourceYaml: string): string {
    const sourceUses = new Map(findUses(parseDocument(sourceYaml)).map((uses) => [uses.action, uses]));
    const example = parseDocument(exampleYaml);
    for (const uses of findUses(example)) {
        if (uses.action === cspellAction) continue;
        const source = sourceUses.get(uses.action);
        if (!source) {
            throw new Error(
                `Every action in the example workflow, except ${cspellAction}, must also be used in spellcheck.yaml.`,
            );
        }
        uses.scalar.value = `${uses.action}@${source.ref}`;
        uses.scalar.comment = source.scalar.comment;
    }
    return example.toString({ lineWidth: 0 });
}

interface Uses {
    /** The `uses:` value in the document. */
    scalar: Scalar;
    action: string;
    ref: string;
}

/**
 * Finds the `uses:` values that name an action with a ref, such as `actions/checkout@v7`.
 * Values without a ref, such as a local action (`./path`), are skipped.
 */
function findUses(doc: Document): Uses[] {
    const found: Uses[] = [];
    visit(doc, {
        Pair(_, pair) {
            if (!isScalar(pair.key) || pair.key.value !== 'uses') return;
            if (!isScalar(pair.value) || typeof pair.value.value !== 'string') return;
            const uses = pair.value.value;
            const at = uses.indexOf('@');
            if (at <= 0) return;
            found.push({ scalar: pair.value, action: uses.slice(0, at), ref: uses.slice(at + 1) });
        },
    });
    return found;
}
