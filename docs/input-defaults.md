# Input Defaults

Each action input does one of two things:

- It changes what CSpell finds.
- It changes how the action shows or judges the results.

The two kinds have different rules for defaults.

## Inputs that change what CSpell finds

These inputs decide which configuration files are loaded, which files are checked, or which unknown words count as issues.

- They have no default. When the user does not set one, the action passes nothing to CSpell. CSpell and the user's CSpell configuration decide.
- When the user sets one, the action passes the value to CSpell as it is.

The reason: a default here overrides the user's CSpell configuration, and nothing in the workflow shows it. It can change whether the action passes or fails.
For example, the `report` input once defaulted to `all`, which overrode the `unknownWords` setting in the user's configuration.

## Inputs that change how results are shown or judged

These inputs change the display, such as suggestions or the summary, or set the action's own policy, such as whether issues fail the run.

They may have defaults, because they cannot change what CSpell finds.
