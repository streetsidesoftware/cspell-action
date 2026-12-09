# Public Examples

This folder holds examples of how to use cspell-action. They serve this repository and others:

- This repository's README injects them.
- Other repositories, such as the [cspell website](https://github.com/streetsidesoftware/cspell/tree/main/website),
  may reference them by path.

Other repositories may rely on every file in this folder. Keep each file's path stable. A change to a file's content
changes what those repositories show.

## Files

- `usage.yaml`: a workflow step that uses cspell-action, with every input set to its default. `pnpm build:readme`
  generates it from `action.yaml`, so change `action.yaml` instead of this file. The version is the placeholder
  `{@ pkg.version @}`, which inject-markdown fills in from this repository's `package.json`.
