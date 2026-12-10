import type { CSpellReporter } from 'cspell';
import { type CSpellApplicationOptions, lint as cspellAppLint } from 'cspell';
import { getDefaultConfigLoader } from 'cspell-lib';

export type ReportChoices =
    | 'all' // all issues are reported
    | 'simple' // only simple misspellings, typos, and flagged words
    | 'typos' // only typos/misspellings, and flagged words
    | 'flagged' // only flagged/forbidden words
    | undefined; // use default reporting;
export interface LintOptions {
    root: string;
    config?: string | string[];
    /**
     * Search for configuration files near each file checked.
     * - `true` - search.
     * - `false` - do not search.
     * - `undefined` - use the CSpell default.
     */
    configSearch?: boolean | undefined;
    /**
     * Trust the configuration files.
     * - `true` - trust.
     * - `false` - do not load JavaScript or TypeScript configuration files.
     * - `undefined` - use the CSpell default.
     */
    trustConfig?: boolean | undefined;
    /**
     * Check files and directories starting with `.`.
     * - `true` - glob searches will match against `.dot` files.
     * - `false` - `.dot` files will NOT be checked.
     * - `undefined` - glob patterns can match explicit `.dot` patterns.
     */
    checkDotFiles: boolean | undefined;
    files?: string[] | undefined;
    showSuggestions?: boolean;
    report?: ReportChoices | undefined;
}

/**
 * Spell check files.
 * @param globs - files or glob patterns to check
 * @param root - the root directory to scan
 * @param reporter - reporter to use.
 */
export async function lint(globs: string[], lintOptions: LintOptions, reporter: CSpellReporter): Promise<void> {
    const { root, config, configSearch, trustConfig, checkDotFiles, files, showSuggestions, report } = lintOptions;
    // It is expected that `files` in the configuration will be used to filter the files.
    const mustFindFiles = !files;
    const options: CSpellApplicationOptions = {
        root,
        config,
        configSearch,
        files,
        // filterFiles: files ? false : undefined,
        mustFindFiles,
        showSuggestions,
        report,
        // Always use the reporter passed to `lint`. An empty list overrides the `reporters` named in a configuration
        // file. Those reporters replace the one passed to `lint`, so the action would not receive the results.
        reporter: [],
    };

    if (checkDotFiles) {
        options.dot = true;
    } else if (checkDotFiles === false) {
        options.dot = false;
    }
    // The CSpell `lint` options do not include trust. It is set on the config loader that `lint` uses.
    if (trustConfig !== undefined) {
        getDefaultConfigLoader().setIsTrusted(trustConfig);
    }
    // console.warn('lint: %o', { globs, lintOptions, options });
    await cspellAppLint(globs, options, reporter);
}
