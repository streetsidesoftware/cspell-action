# Input Defaults

Each action input does one of two things:

- It changes how CSpell checks a file.
- It changes which files are checked, or how the action shows or judges the results.

The two kinds have different rules for defaults.

## Inputs that change how a file is checked

These inputs decide which configuration files are loaded, or which unknown words count as issues.

- They have no default. When the user does not set one, the action passes nothing to CSpell. CSpell and the user's CSpell configuration decide.
- When the user sets one, the action passes the value to CSpell as it is.

The reason: a default here overrides the user's CSpell configuration, and nothing in the workflow shows it. It can change whether the action passes or fails.
For example, the `report` input once defaulted to `all`, which overrode the `unknownWords` setting in the user's configuration.

## Other inputs

These inputs pick the files to check, change the display, or set the action's own policy, such as whether issues fail the run.

They may have defaults, because they do not change how a file is checked.
