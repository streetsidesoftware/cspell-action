import { describe, expect, test } from 'vitest';
import { parse } from 'yaml';

import { buildUsage } from './build-usage.ts';

describe('buildUsage', () => {
    test('writes each description as comments above the input, with a blank line between inputs', () => {
        const actionYaml = `
inputs:
  files:
    description: |
      Glob patterns to check.
      Example:
        files: |
          **/*.ts
  strict:
    description: |
      Fail on issues.
    default: 'true'
`;
        expect(buildUsage(actionYaml)).toBe(`- uses: streetsidesoftware/cspell-action@v{@ pkg.version @}
  with:
    # Glob patterns to check.
    # Example:
    #   files: |
    #     **/*.ts
    files: ""

    # Fail on issues.
    strict: "true"
`);
    });

    test('sets each input to its default, or to an empty string without one', () => {
        const actionYaml = `
inputs:
  inline:
    default: warning
  strict:
    default: 'true'
  quoted:
    default: "it's a value"
  root:
    required: false
`;
        expect(parse(buildUsage(actionYaml))).toEqual([
            {
                uses: 'streetsidesoftware/cspell-action@v{@ pkg.version @}',
                with: { inline: 'warning', strict: 'true', quoted: "it's a value", root: '' },
            },
        ]);
    });

    test('writes no comment for an input without a description', () => {
        expect(buildUsage('inputs:\n  root:\n    required: false\n')).toContain('  with:\n    root: ""\n');
    });
});
