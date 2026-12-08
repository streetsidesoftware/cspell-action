# Run Book

## Releasing the Action

Releases are made by [Release Please](https://github.com/googleapis/release-please). A maintainer reviews and merges the release PR. The workflows do the rest.

### How it works

- Release Please keeps a release PR open on `main`, titled `chore(main): release <version>`. Each push to `main` updates it: the next version, the `CHANGELOG.md` entry, and the version in the `README.md` examples.
- The next version and the changelog come from the commits on `main`. PRs are squash-merged, so each PR title becomes a commit message. A `feat:` title bumps the minor version. A `!` after the type, or a `BREAKING CHANGE:` footer, bumps the major version. Other types bump the patch version.
- Only commit types that appear in the changelog start a release. After merging only hidden types, such as `chore:` or `ci:`, there is no release PR, unless one of them has a `Release-As:` line. Which types appear in the changelog is set in `release-please-config.json`.
- Merging the release PR is the release. Release Please then creates the GitHub release and the `v<major>.<minor>.<patch>` tag. The same run moves the `latest`, `v<major>` and `v<major>.<minor>` tags to the release commit, so workflows that use `@latest`, `@v<major>` or `@v<major>.<minor>` get the new release.

### Steps

1. Open the [release PR](https://github.com/streetsidesoftware/cspell-action/pulls?q=is%3Apr+is%3Aopen+label%3A%22autorelease%3A+pending%22).
1. Check the version and the changelog entry.
1. Wait for the checks to pass, then merge the PR.
1. Check the result:
   - The `release-please` run for the merge succeeded on the [Actions](https://github.com/streetsidesoftware/cspell-action/actions) page.
   - The new release is listed under [Releases](https://github.com/streetsidesoftware/cspell-action/releases).
   - The `latest`, `v<major>` and `v<major>.<minor>` [tags](https://github.com/streetsidesoftware/cspell-action/tags) point to the release commit.

The release notes can be edited on the GitHub release after it is created.

### When something goes wrong

If something goes wrong with a published release, don't repair it by hand. Make a new patch release instead.

- **The release PR was merged, but no release was created.** The merged PR still has the `autorelease: pending` label. Run the `release-please` workflow by hand from the Actions page. Until that release exists, no new release PR is opened.
- **The release PR is missing or out of date.** First check the item above. Then run the `release-please PR` workflow by hand from the Actions page.
- **The release PR has the wrong version.** When you squash-merge a PR, type `Release-As: <version>` as the last line of the commit message in the merge dialog. The repo leaves that message empty, so a line in the PR description is not used. Release Please updates the release PR to that version.
- **The release was created, but the tags did not move.** The `latest`, `v<major>` and `v<major>.<minor>` tags should all point to the release commit. If they point elsewhere or are missing, don't move them by hand. Make a new patch release: its release run moves the tags again. If there is no fix to ship, use a `Release-As:` line with the next patch version, as in the item above. An agent that finds a release in this state stops and reports it to a maintainer.
- Don't cancel a `release-please` run that is creating a release: it can leave the release half done or the version tags deleted.

<!-- cspell:ignore autorelease -->
