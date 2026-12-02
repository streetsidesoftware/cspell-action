import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

import type { CSpellApplicationOptions, CSpellReporter } from 'cspell';
import { lint as cspellAppLint } from 'cspell';
import { getDefaultConfigLoader } from 'cspell-lib';

export type ReportChoices =
    | 'all' // all issues are reported
    | 'simple' // only simple misspellings, typos, and flagged words
    | 'typos' // only typos/misspellings, and flagged words
    | 'flagged' // only flagged/forbidden words
    | undefined; // use default reporting;
export interface LintOptions {
    root: string;
    config?: string;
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
    const { root, config, checkDotFiles, files, showSuggestions, report } = lintOptions;
    // It is expected that `files` in the configuration will be used to filter the files.
    const mustFindFiles = !files;
    const options: CSpellApplicationOptions = {
        root,
        config: await configFilesToLoad(root, config),
        files,
        // filterFiles: files ? false : undefined,
        mustFindFiles,
        showSuggestions,
        report,
    };

    if (checkDotFiles) {
        options.dot = true;
    } else if (checkDotFiles === false) {
        options.dot = false;
    }
    // console.warn('lint: %o', { globs, lintOptions, options });
    await cspellAppLint(globs, options, reporter);
}

/**
 * The config files to name when `config` is set.
 *
 * Naming a config stops cspell from loading the nearest config in the root or the folders above it. Naming that
 * config after `config` keeps it merged on top of the named one.
 */
export async function configFilesToLoad(root: string, config: string | undefined): Promise<string[] | undefined> {
    if (!config) return undefined;
    const found = await getDefaultConfigLoader().searchForConfigFile(root);
    const foundFile = found && fileURLToPath(found.url);
    return foundFile && foundFile !== path.resolve(config) ? [config, foundFile] : [config];
}
