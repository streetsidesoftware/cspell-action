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
  `{@ pkg.version @}`. inject-markdown fills it in from the `package.json` the directive names. This repository's
  README names its own. Another repository names this one's, for example
  `#values-file=pkg:https://github.com/streetsidesoftware/cspell-action/blob/main/package.json`.
- `workflow.yaml`: a complete workflow that checks spelling with cspell-action. It is written by hand. The
  cspell-action version is the same placeholder as in `usage.yaml`. `pnpm build:readme` copies the versions of the
  other actions, such as `actions/checkout`, from `.github/workflows/spellcheck.yaml`, which Dependabot keeps current.
  Every action this example uses must also appear there.
