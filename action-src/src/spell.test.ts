import path from 'node:path';

import { Issue } from 'cspell';
import { getDefaultConfigLoader } from 'cspell-lib';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { CSpellReporterForGithubAction } from './reporter.js';
import * as spell from './spell.js';
import {
    createIssueCommandCollector,
    fixturesLocation,
    mockLogger,
    resolveFile,
    resolveFiles,
    root,
    sourceDir,
} from './test/helper.js';

const sc: typeof expect.stringContaining = (...s) => expect.stringContaining(...s);
const rOptions = { verbose: false, treatFlaggedWordsAsErrors: false, summary: false };

vi.spyOn(console, 'warn').mockImplementation(() => undefined);

describe('Validate Spell Checking', () => {
    afterEach(() => {
        vi.clearAllMocks();
        // `trustConfig` sets the trust of CSpell's shared config loader. Restore the CSpell default.
        getDefaultConfigLoader().setIsTrusted(true);
    });

    test('Linting some files', async () => {
        const options = {
            root,
            checkDotFiles: undefined,
        };
        const logger = mockLogger();
        const reporter = new CSpellReporterForGithubAction('none', { ...rOptions, verbose: false }, logger);
        await spell.lint(['action-src/src/spell.ts', 'fixtures/sampleCode/ts/**/*.ts'], options, reporter.reporter);
        const r = reporter;
        expect(r.result.files).toBe(2);
        expect(r.result.issues).toBe(0);
        expect(r.result.filesWithIssues.size).toBe(0);
        expect(r.issues).toEqual([]);
        expect(logger.info).not.toHaveBeenCalledWith(expect.stringContaining('spell.ts'));
        expect(logger.info).toHaveBeenCalledTimes(0);
    });

    test('Linting some files (Verbose)', async () => {
        const options = {
            root,
            checkDotFiles: undefined,
        };
        const logger = mockLogger();
        const reporter = new CSpellReporterForGithubAction('none', { ...rOptions, verbose: true }, logger);
        await spell.lint(['action-src/src/spell.ts', 'fixtures/sampleCode/ts/**/*.ts'], options, reporter.reporter);
        const r = reporter;
        expect(r.result.files).toBe(2);
        expect(r.result.issues).toBe(0);
        expect(r.result.filesWithIssues.size).toBe(0);
        expect(r.issues).toEqual([]);
        expect(logger.info).toHaveBeenCalledWith(expect.stringContaining('spell.ts'));
    });

    test.each`
        glob                                  | checkDotFiles | expected
        ${'fixtures/sampleDotFiles/**'}       | ${undefined}  | ${[sc('.dot_dir/sample_nested.ts'), sc('.dot_sample.ts'), sc('ts/sample.ts')]}
        ${'fixtures/sampleDotFiles/**'}       | ${true}       | ${[sc('.dot_dir/sample_nested.ts'), sc('.dot_sample.ts'), sc('ts/sample.ts')]}
        ${'fixtures/sampleDotFiles/**'}       | ${false}      | ${[sc('ts/sample.ts')]}
        ${'fixtures/sampleDotFiles/**/.*.ts'} | ${undefined}  | ${[sc('.dot_sample.ts')]}
        ${'fixtures/sampleDotFiles/**/.*.ts'} | ${true}       | ${[sc('.dot_sample.ts')]}
        ${'fixtures/sampleDotFiles/**/.*.ts'} | ${false}      | ${[sc('.dot_sample.ts')]}
        ${'fixtures/sampleDotFiles/**/.*/**'} | ${undefined}  | ${[sc('.dot_dir/sample_nested.ts')]}
        ${'fixtures/sampleDotFiles/**/.*/**'} | ${true}       | ${[sc('.dot_dir/sample_nested.ts')]}
        ${'fixtures/sampleDotFiles/**/.*/**'} | ${false}      | ${[sc('.dot_dir/sample_nested.ts')]}
    `('Linting checkDotFiles $glob $checkDotFiles', async ({ glob, checkDotFiles, expected }) => {
        const options = {
            root,
            checkDotFiles,
        };
        const info: string[] = [];
        const logger = mockLogger({ info: vi.fn((msg) => info.push(msg)) });
        const reporter = new CSpellReporterForGithubAction('none', { ...rOptions, verbose: true }, logger);
        await spell.lint([glob], options, reporter.reporter);
        expect(info.sort()).toEqual(expected);
    });

    const defaultResult = {
        cachedFiles: 0,
        errors: 0,
        files: 0,
        filesWithIssues: new Set(),
        issues: 0,
        skippedFiles: 0,
    };

    const sampleConfig = resolveFile('fixtures/cspell.json', sourceDir);
    const sampleConfigTs = resolveFile('fixtures/sampleCode/ts/cspell.config.yaml', sourceDir);
    const noConfigSearchConfig = resolveFile('fixtures/cspell-no-config-search.json', sourceDir);
    const trustJsConfig = resolveFile('fixtures/trust/cspell.config.mjs', sourceDir);
    const trustImportJsConfig = resolveFile('fixtures/trust/cspell-import-js.json', sourceDir);
    const trustReporterConfig = resolveFile('fixtures/trust/cspell-reporter.json', sourceDir);

    const sampleCodeTsOptions = {
        root: f('sampleCode/ts'),
    };

    const samplesWithErrorsOptions = {
        root: f('reporting/samples_with_errors'),
    };

    test.each`
        globs                   | files                                            | options                       | expected
        ${[]}                   | ${['fixtures/sampleCode/ts/sample.ts']}          | ${{}}                         | ${{ files: 1 }}
        ${['**/*.ts']}          | ${['fixtures/sampleCode/ts/sample.ts']}          | ${{}}                         | ${{ files: 1 }}
        ${[]}                   | ${['fixtures/sampleCode/ts/missing.ts']}         | ${{}}                         | ${{ files: 1, skippedFiles: 1 }}
        ${[]}                   | ${[]}                                            | ${{}}                         | ${{ files: 0 }}
        ${[]}                   | ${undefined}                                     | ${sampleCodeTsOptions}        | ${{ files: 1 }}
        ${[]}                   | ${['fixtures/sampleCode/ts/cspell.config.yaml']} | ${{ config: sampleConfig }}   | ${{ files: 1 }}
        ${[]}                   | ${['fixtures/sampleCode/ts/cspell.config.yaml']} | ${{ config: sampleConfigTs }} | ${{ files: 1, skippedFiles: 1 }}
        ${['**/*.ts']}          | ${['fixtures/sampleCode/ts/cspell.config.yaml']} | ${{ config: sampleConfig }}   | ${{ files: 1, skippedFiles: 1 }}
        ${['**/ts/missing.ts']} | ${undefined}                                     | ${{}}                         | ${{ files: 0 }}
    `('Linting no errors $globs $files $options', async ({ globs, files, options, expected }) => {
        const opts: spell.LintOptions = {
            root,
            checkDotFiles: undefined,
            files: resolveFiles(files, sourceDir),
            ...options,
        };
        const info: string[] = [];
        const logger = mockLogger({ info: vi.fn((msg) => info.push(msg)) });
        const reporter = new CSpellReporterForGithubAction('warning', { ...rOptions, verbose: false }, logger);
        await spell.lint(globs, opts, reporter.reporter);
        expect(reporter.result).toEqual({ ...defaultResult, ...expected });
    });

    // cspell:ignore Functon countt blacklist colours errrrorrs
    test.each`
        globs | report       | options                     | expected                                                        | expectedIssues
        ${[]} | ${undefined} | ${samplesWithErrorsOptions} | ${{ files: 1, filesWithIssues: s('withErrors.ts'), issues: 4 }} | ${['Functon', 'countt', 'blacklist', 'colours']}
        ${[]} | ${'all'}     | ${samplesWithErrorsOptions} | ${{ files: 1, filesWithIssues: s('withErrors.ts'), issues: 5 }} | ${['Functon', 'countt', 'blacklist', 'colours', 'errrrorrs']}
        ${[]} | ${'typos'}   | ${samplesWithErrorsOptions} | ${{ files: 1, filesWithIssues: s('withErrors.ts'), issues: 3 }} | ${['Functon', 'blacklist', 'colours']}
        ${[]} | ${'simple'}  | ${samplesWithErrorsOptions} | ${{ files: 1, filesWithIssues: s('withErrors.ts'), issues: 4 }} | ${['Functon', 'countt', 'blacklist', 'colours']}
        ${[]} | ${'flagged'} | ${samplesWithErrorsOptions} | ${{ files: 1, filesWithIssues: s('withErrors.ts'), issues: 1 }} | ${['blacklist']}
    `('Linting report: $report $options', async ({ globs, report, options, expected, expectedIssues }) => {
        const opts: spell.LintOptions = {
            root,
            checkDotFiles: undefined,
            ...options,
            report,
        };
        const info: string[] = [];
        const collector = createIssueCommandCollector();
        const issues: Issue[] = [];
        const logger = mockLogger({ info: vi.fn((msg) => info.push(msg)), issueCommand: collector.issueCommand });
        const reporter = new CSpellReporterForGithubAction('warning', { ...rOptions, verbose: false }, logger);
        reporter.onIssue = (issue) => issues.push(issue);
        await spell.lint(globs, opts, reporter.reporter);
        expect(reporter.result).toEqual({ ...defaultResult, ...expected });
        expect(issues.map((issue) => issue.text)).toEqual(expectedIssues);
    });

    // The search finds `fixtures/reporting/cspell.config.yaml`, which flags `blacklist` and reports only simple issues.
    // `fixtures/cspell-no-config-search.json` sets `noConfigSearch: true`.
    test.each`
        config                  | configSearch | expectedIssues
        ${sampleConfig}         | ${undefined} | ${['Functon', 'countt', 'blacklist', 'colours']}
        ${sampleConfig}         | ${true}      | ${['Functon', 'countt', 'blacklist', 'colours']}
        ${sampleConfig}         | ${false}     | ${['Functon', 'countt', 'colours', 'errrrorrs']}
        ${noConfigSearchConfig} | ${undefined} | ${['Functon', 'countt', 'colours', 'errrrorrs']}
        ${noConfigSearchConfig} | ${true}      | ${['Functon', 'countt', 'blacklist', 'colours']}
    `('Linting configSearch: $configSearch $config', async ({ config, configSearch, expectedIssues }) => {
        const opts: spell.LintOptions = {
            root,
            config,
            configSearch,
            checkDotFiles: undefined,
            files: resolveFiles(['fixtures/reporting/samples_with_errors/withErrors.ts'], sourceDir),
        };
        const issues: Issue[] = [];
        const logger = mockLogger({ issueCommand: createIssueCommandCollector().issueCommand });
        const reporter = new CSpellReporterForGithubAction('warning', { ...rOptions, verbose: false }, logger);
        reporter.onIssue = (issue) => issues.push(issue);
        await spell.lint([], opts, reporter.reporter);
        expect(issues.map((issue) => issue.text)).toEqual(expectedIssues);
    });

    // The search finds `fixtures/trust/cspell.config.mjs`, which adds the word `jsconfigword`.
    // cspell:ignore jsconfigword
    test.each`
        trustConfig  | expectedIssues
        ${undefined} | ${[]}
        ${true}      | ${[]}
        ${false}     | ${['jsconfigword']}
    `('Linting trustConfig: $trustConfig', async ({ trustConfig, expectedIssues }) => {
        const opts: spell.LintOptions = {
            root,
            config: sampleConfig,
            trustConfig,
            checkDotFiles: undefined,
            files: resolveFiles(['fixtures/trust/samples_with_errors/sample.md'], sourceDir),
        };
        const issues: Issue[] = [];
        const logger = mockLogger({ issueCommand: createIssueCommandCollector().issueCommand });
        const reporter = new CSpellReporterForGithubAction('warning', { ...rOptions, verbose: false }, logger);
        reporter.onIssue = (issue) => issues.push(issue);
        await spell.lint([], opts, reporter.reporter);
        expect(issues.map((issue) => issue.text)).toEqual(expectedIssues);
        expect(reporter.result.errors).toBe(0);
    });

    // `fixtures/trust/cspell-import-js.json` imports `fixtures/trust/cspell.config.mjs`.
    test.each`
        config                 | trustConfig  | expected
        ${trustJsConfig}       | ${undefined} | ${{ files: 1, errors: 0 }}
        ${trustJsConfig}       | ${true}      | ${{ files: 1, errors: 0 }}
        ${trustJsConfig}       | ${false}     | ${{ files: 0, errors: 1 }}
        ${trustImportJsConfig} | ${undefined} | ${{ files: 1, errors: 0 }}
        ${trustImportJsConfig} | ${true}      | ${{ files: 1, errors: 0 }}
        ${trustImportJsConfig} | ${false}     | ${{ files: 0, errors: 1 }}
    `('Linting a JavaScript config, trustConfig: $trustConfig $config', async ({ config, trustConfig, expected }) => {
        const opts: spell.LintOptions = {
            root,
            config,
            trustConfig,
            checkDotFiles: undefined,
            files: resolveFiles(['fixtures/trust/samples_with_errors/sample.md'], sourceDir),
        };
        const logger = mockLogger({ issueCommand: createIssueCommandCollector().issueCommand });
        const reporter = new CSpellReporterForGithubAction('warning', { ...rOptions, verbose: false }, logger);
        await spell.lint([], opts, reporter.reporter);
        expect(reporter.result).toEqual(expect.objectContaining({ ...expected, issues: 0 }));
    });

    // `fixtures/trust/cspell-reporter.json` names `fixtures/trust/reporter.mjs`, which throws when it is loaded.
    test('Linting a config with reporters, trustConfig: undefined', async () => {
        const opts: spell.LintOptions = {
            root,
            config: trustReporterConfig,
            checkDotFiles: undefined,
            files: resolveFiles(['fixtures/trust/samples_with_errors/sample.md'], sourceDir),
        };
        const logger = mockLogger({ issueCommand: createIssueCommandCollector().issueCommand });
        const reporter = new CSpellReporterForGithubAction('warning', { ...rOptions, verbose: false }, logger);
        await expect(spell.lint([], opts, reporter.reporter)).rejects.toThrow(
            'The reporter named in the configuration was loaded.',
        );
    });

    test('Linting a config with reporters, trustConfig: false', async () => {
        const opts: spell.LintOptions = {
            root,
            config: trustReporterConfig,
            trustConfig: false,
            checkDotFiles: undefined,
            files: resolveFiles(['fixtures/trust/samples_with_errors/sample.md'], sourceDir),
        };
        const issues: Issue[] = [];
        const logger = mockLogger({ issueCommand: createIssueCommandCollector().issueCommand });
        const reporter = new CSpellReporterForGithubAction('warning', { ...rOptions, verbose: false }, logger);
        reporter.onIssue = (issue) => issues.push(issue);
        await spell.lint([], opts, reporter.reporter);
        expect(issues.map((issue) => issue.text)).toEqual(['jsconfigword']);
        expect(reporter.result).toEqual(expect.objectContaining({ files: 1, issues: 1, errors: 0 }));
    });
});

function s<T>(...parts: T[]): Set<T> {
    return new Set(parts);
}

/**
 * resolve fixture path
 * @param parts
 * @returns
 */
function f(...parts: string[]): string {
    return path.resolve(fixturesLocation, ...parts);
}
