import { describe, expect, test } from 'vitest';

import { formatUsage } from './format-usage.ts';

describe('formatUsage', () => {
    test('writes each description as comments above the input', () => {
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
        expect(formatUsage(actionYaml)).toBe(`- uses: streetsidesoftware/cspell-action@v{@ pkg.version @}
  with:
    # Glob patterns to check.
    # Example:
    #   files: |
    #     **/*.ts
    files: ''

    # Fail on issues.
    strict: true
`);
    });

    test.each`
        defaultYaml           | expected
        ${"default: ''"}      | ${"''"}
        ${'default: warning'} | ${'warning'}
        ${"default: 'false'"} | ${'false'}
        ${'default: a b'}     | ${"'a b'"}
        ${"default: it's"}    | ${"'it''s'"}
    `('formats the default `$defaultYaml` as $expected', ({ defaultYaml, expected }) => {
        const actionYaml = `inputs:\n  name:\n    ${defaultYaml}\n`;
        expect(formatUsage(actionYaml)).toContain(`    name: ${expected}\n`);
    });

    test('formats an input without a description', () => {
        expect(formatUsage('inputs:\n  root:\n    required: false\n')).toContain("  with:\n    root: ''\n");
    });
});
