import { unindent } from '@streetsidesoftware/unindent';
import { describe, expect, test } from 'vitest';

import { syncActionRefs } from './sync-example-workflow.ts';

describe('syncActionRefs', () => {
    test('copies each ref from the source and keeps the rest of the example', () => {
        const sourceYaml = unindent`\
            jobs:
              spellcheck: # run the action
                steps:
                  - uses: actions/checkout@v8
                  - uses: actions/setup-node@abc123 # v5.0.0
                  - uses: streetsidesoftware/cspell-action@v9.3.0
        `;
        const exampleYaml = unindent`\
            name: 'Check spelling'

            jobs:
              spellcheck:
                steps:
                  # Check out the code.
                  - uses: actions/checkout@v7
                    with:
                      persist-credentials: false
                  - uses: streetsidesoftware/cspell-action@v{@ pkg.version @}
        `;
        expect(syncActionRefs(exampleYaml, sourceYaml)).toBe(unindent`\
            name: 'Check spelling'

            jobs:
              spellcheck:
                steps:
                  # Check out the code.
                  - uses: actions/checkout@v8
                    with:
                      persist-credentials: false
                  - uses: streetsidesoftware/cspell-action@v{@ pkg.version @}
        `);
    });

    test('copies the comment after the ref, such as the version of a SHA', () => {
        const sourceYaml = unindent`\
            steps:
              - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        `;
        const exampleYaml = unindent`\
            steps:
              - uses: actions/checkout@v7
        `;
        expect(syncActionRefs(exampleYaml, sourceYaml)).toBe(sourceYaml);
    });

    test('skips a local action', () => {
        const exampleYaml = unindent`\
            jobs:
              spellcheck:
                steps:
                  - uses: ./
        `;
        expect(syncActionRefs(exampleYaml, '')).toBe(exampleYaml);
    });

    test('fails when the source does not use an action the example uses', () => {
        const sourceYaml = unindent`\
            jobs:
              spellcheck:
                steps:
                  - uses: actions/checkout@v8
        `;
        const exampleYaml = unindent`\
            jobs:
              spellcheck:
                steps:
                  - uses: actions/setup-node@v5
        `;
        expect(() => syncActionRefs(exampleYaml, sourceYaml)).toThrow(
            'Every action in the example workflow, except streetsidesoftware/cspell-action, must also be used in spellcheck.yaml.',
        );
    });
});
