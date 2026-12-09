# cspell-action

Uses [cspell](https://github.com/streetsidesoftware/cspell/tree/main/packages/cspell) to check code.

## Installation

Add this step to a job, after `actions/checkout`:

<!-- x-release-please-start-version -->

```yaml
- uses: streetsidesoftware/cspell-action@v9.3.0
```

<!-- x-release-please-end -->

See [Example](#example) for a complete workflow.

## Usage

<!-- x-release-please-start-version -->

<!--- @@inject: public-examples/usage.yaml#values-file=pkg:package.json --->

```yaml
- uses: streetsidesoftware/cspell-action@v9.3.0
  with:
    # Define glob patterns to filter the files to be checked. Use a new line between patterns to define multiple patterns.
    # The default is to check ALL files that were changed in the pull_request or push.
    # Note: `ignorePaths` defined in cspell.json still apply.
    # Example:
    #   files: |
    #     **/*.{ts,js}
    #     !dist/**/*.{ts,js}
    files: ''

    # Limit the files checked to the ones in the pull request or push.
    incremental_files_only: 'true'

    # Path to a CSpell configuration file, e.g. `cspell.json` or `cspell.config.yaml`.
    # To include multiple configuration files, list one per line:
    #   config: |
    #     cspell.json
    #     cspell.ci.json
    # If not provided, the spell checker will search for the nearest configuration file.
    config: ''

    # Search for CSpell configuration files near each file checked.
    # Allowed values are: true, false
    # If not provided, the CSpell default is used.
    config_search: ''

    # Trust the repository's CSpell configuration files.
    # When false, CSpell does not load JavaScript or TypeScript configuration files
    # (.js, .cjs, .mjs, .ts, .mts, .cts). Search skips them, and naming or importing one is an error.
    # Reporters named in configuration files are not loaded either.
    # Allowed values are: true, false
    # If not provided, the CSpell default is used.
    trust_config: ''

    # The point in the directory tree to start spell checking.
    # If not provided, the working directory is used.
    root: ''

    # Notification level to use with inline reporting of spelling errors.
    # Allowed values are: warning, error, none
    inline: warning

    # Treat flagged / forbidden words as errors.
    # Allowed values are: true, false
    treat_flagged_words_as_errors: 'false'

    # Determines if the action should be failed if any spelling issues are found.
    # Allowed values are: true, false
    strict: 'true'

    # Generate Spelling suggestions.
    suggestions: 'false'

    # Increase the log output to include progress.
    # Allowed values are: true, false
    verbose: 'false'

    # Check files and directories starting with `.`.
    # - "true" - glob searches will match against `.dot` files.
    # - "false" - `.dot` files will NOT be checked.
    # - "explicit" - glob patterns can match explicit `.dot` patterns.
    check_dot_files: explicit

    # Use the `files` setting from the CSpell configuration file.
    # - "true" - Overrides the `input.files` setting.
    # - "false" - Use the `input.files` setting.
    use_cspell_files: 'false'

    # Set how unknown words are reported.
    # - "all" - all issues are reported.
    # - "simple" - only unknown words are reported.
    # - "typos" - only typos are reported.
    # - "flagged" - only flagged words are reported.
    report: ''

    # Include a summary of the results in the output.
    # Allowed values are: true, false
    summary: 'false'
```

<!--- @@inject-end: public-examples/usage.yaml#values-file=pkg:package.json --->

<!-- x-release-please-end -->

## Example

This repository runs the action with [`.github/workflows/spellcheck.yaml`](.github/workflows/spellcheck.yaml):

<!-- x-release-please-start-version -->

<!--- @@inject: .github/workflows/spellcheck.yaml --->

```yaml
name: 'Check spelling'
on: # rebuild any PRs and main branch changes
  pull_request:
  push:
    branches:
      - main

# Only the latest result matters.
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

permissions:
  contents: read

jobs:
  spellcheck: # run the action
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          persist-credentials: false
      - uses: streetsidesoftware/cspell-action@v9.3.0
```

<!--- @@inject-end: .github/workflows/spellcheck.yaml --->

<!-- x-release-please-end -->

## Yarn 2 - PlugNPlay

To use dictionaries stored within a Yarn 2 workspace, there are two choices:

1. Add `"usePnP": true` to the workspace `cspell.json` file. This tells `cspell` to search for the
   nearest `.pnp.js` or `.pnp.cjs` file and load it.

Example for medical terms:

```js
{
  "usePnP": true,
  "import": ["@cspell/dict-medicalterms/cspell-ext.json"]
}
```

2. Require the `.pnp.js` or `.pnp.cjs` in a `cspell.config.js` file.
   This must be done before importing any packages.

```js
'use strict';
require('./.pnp.js').setup(); // or './.pnp.cjs'

/** @type { import("@cspell/cspell-types").CSpellUserSettings } */
const cspell = {
  description: 'Yarn 2 Aware cspell config',
  import: ['@cspell/dict-medicalterms/cspell-ext.json'],
};
module.exports = cspell;
```

## Outputs

```yaml
outputs:
  success:
    description: |
      "true" if no spelling issues were found, otherwise "false".
  number_of_files_checked:
    description: |
      The actual number of files that were checked.
  number_of_issues:
    description: |
      The number of issues found.
  number_of_files_with_issues:
    description: |
      The number of files that had issues.
  errors:
    description: |
      The number of errors found. This is the number issues found or configuration errors.
  files_with_issues:
    description: |
      List of files with issues. Use `fromJSON()` to decode.
      The files are relative to the repository root.
  results:
    description: |
      The JSON encoded results.
```

Example Output:

```json
{
  "success": "false",
  "number_of_files_checked": "3",
  "number_of_issues": "2",
  "number_of_files_with_issues": "1",
  "files_with_issues": "[\"src/withErrors.ts\"]",
  "result": "{\"success\":false,\"number_of_issues\":2,\"number_of_files_checked\":3,\"files_with_issues\":[\"src/withErrors.ts\"]}"
}
```

<!---
cspell:ignore medicalterms

--->
