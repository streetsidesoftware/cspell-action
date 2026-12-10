import * as path from 'node:path';
import * as process from 'node:process';

import { getDefaultConfigLoader } from 'cspell-lib';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { action } from './action.js';
import { extractConfigFiles } from './ActionParams.js';
import { Context } from './actions/github/index.js';
import { AppError } from './error.js';
import { fetchGithubActionFixture, root, sourceDir } from './test/helper.js';

const configFile = path.resolve(root, 'cspell.json');

const spyWarn = vi.spyOn(console, 'warn').mockImplementation(() => {});
const spyLog = vi.spyOn(console, 'log').mockImplementation(() => {});
const spyError = vi.spyOn(console, 'error').mockImplementation(() => {});

const spyStdout = vi.spyOn(process.stdout, 'write').mockImplementation(function () {
    return true;
});

describe('Validate Action', () => {
    beforeEach(() => {
        cleanEnv();
        spyWarn.mockClear();
        spyError.mockClear();
        spyLog.mockClear();
        spyStdout.mockClear();
    });

    afterEach(() => {
        // `trust_config` sets the trust of CSpell's shared config loader. Restore the CSpell default.
        getDefaultConfigLoader().setIsTrusted(true);
    });

    test.each`
        test                            | file                                            | expected
        ${'bad root'}                   | ${'bad_params/bad_root.json'}                   | ${new AppError('Bad Configuration.')}
        ${'missing config'}             | ${'bad_params/missing_config.json'}             | ${new AppError('Bad Configuration.')}
        ${'bad inline'}                 | ${'bad_params/bad_inline.json'}                 | ${new AppError('Bad Configuration.')}
        ${'bad_incremental_files_only'} | ${'bad_params/bad_incremental_files_only.json'} | ${new AppError('Bad Configuration.')}
        ${'bad strict'}                 | ${'bad_params/bad_strict.json'}                 | ${new AppError('Bad Configuration.')}
        ${'missing import'}             | ${'missing-include/missing_include.json'}       | ${new AppError('Bad Configuration.')}
    `('$test', async ({ file, expected }) => {
        const context = createContextFromFile(file);
        expect.assertions(1);
        await expect(action(context)).rejects.toEqual(expected);
    });

    // A config in the root is loaded only when it is named.
    const withRootConfig = { INPUT_CONFIG: './fixtures/cspell.json\n./cspell.json' };

    test.each`
        testName                                   | file                              | params            | expected
        ${'event pr 1594'}                         | ${'pr_1594_env.json'}             | ${{}}             | ${true}
        ${'event push main.js'}                    | ${'push.json'}                    | ${{}}             | ${true}
        ${'event pull_request main.js'}            | ${'pull_request.json'}            | ${withRootConfig} | ${true}
        ${'event pull_request_with_files main.js'} | ${'pull_request_with_files.json'} | ${withRootConfig} | ${true}
    `('$testName', async ({ file, params, expected }) => {
        const context = createContextFromFile(file, params);
        expect.assertions(1);
        await expect(action(context)).resolves.toBe(expected);
    });

    test.each`
        testName           | file                  | expected
        ${'event pr 1594'} | ${'pr_1594_env.json'} | ${true}
    `('$testName', async ({ file, expected }) => {
        const context = createContextFromFile(file);
        expect.assertions(1);
        await expect(action(context)).resolves.toBe(expected);
    });

    // The search finds `fixtures/reporting/cspell.config.yaml`, which flags `blacklist` and reports only simple issues.
    // cspell:ignore Functon countt colours errrrorrs
    test.each`
        configSearch | expectedWords
        ${''}        | ${['Functon', 'countt', 'blacklist', 'colours']}
        ${'true'}    | ${['Functon', 'countt', 'blacklist', 'colours']}
        ${'false'}   | ${['Functon', 'countt', 'colours', 'errrrorrs']}
    `('config_search $configSearch', async ({ configSearch, expectedWords }) => {
        const warnings: string[] = [];
        spyWarn.mockImplementation((_: string, msg: string) => warnings.push(msg));
        const context = createContextFromFile('pull_request.json', {
            INPUT_FILES: 'reporting/samples_with_errors/**',
            INPUT_INCREMENTAL_FILES_ONLY: 'false',
            INPUT_ROOT: path.resolve(sourceDir, 'fixtures'),
            INPUT_CONFIG: path.resolve(sourceDir, 'fixtures/cspell.json'),
            INPUT_CONFIG_SEARCH: configSearch,
        });
        await expect(action(context)).resolves.toBe(false);
        expect(warnings.map((msg) => msg.match(/\((\w+)\)/)?.[1])).toEqual(expectedWords);
    });

    // The search finds `fixtures/trust/cspell.config.mjs`, which adds the word `jsconfigword`.
    // cspell:ignore jsconfigword
    test.each`
        trustConfig | expectedWords
        ${''}       | ${[]}
        ${'true'}   | ${[]}
        ${'false'}  | ${['jsconfigword']}
    `('trust_config $trustConfig', async ({ trustConfig, expectedWords }) => {
        const warnings: string[] = [];
        spyWarn.mockImplementation((_: string, msg: string) => warnings.push(msg));
        const context = createContextFromFile('pull_request.json', {
            INPUT_FILES: 'trust/samples_with_errors/**',
            INPUT_INCREMENTAL_FILES_ONLY: 'false',
            INPUT_ROOT: path.resolve(sourceDir, 'fixtures'),
            INPUT_CONFIG: path.resolve(sourceDir, 'fixtures/cspell.json'),
            INPUT_TRUST_CONFIG: trustConfig,
        });
        await expect(action(context)).resolves.toBe(!expectedWords.length);
        expect(warnings.map((msg) => msg.match(/\((\w+)\)/)?.[1])).toEqual(expectedWords);
    });

    // `fixtures/reporters/cspell-reporter.json` names `fixtures/reporters/reporter.mjs`, which throws when it is loaded.
    // The search finds `fixtures/reporting/cspell.config.yaml`, which flags `blacklist` and reports only simple issues.
    test('config that names reporters', async () => {
        const warnings: string[] = [];
        spyWarn.mockImplementation((_: string, msg: string) => warnings.push(msg));
        const context = createContextFromFile('pull_request.json', {
            INPUT_FILES: 'reporting/samples_with_errors/**',
            INPUT_INCREMENTAL_FILES_ONLY: 'false',
            INPUT_ROOT: path.resolve(sourceDir, 'fixtures'),
            INPUT_CONFIG: path.resolve(sourceDir, 'fixtures/reporters/cspell-reporter.json'),
        });
        await expect(action(context)).resolves.toBe(false);
        expect(warnings.map((msg) => msg.match(/\((\w+)\)/)?.[1])).toEqual([
            'Functon',
            'countt',
            'blacklist',
            'colours',
        ]);
    });

    test.each`
        files        | root                    | rootConfig              | expected
        ${'**'}      | ${'fixtures'}           | ${'cspell.json'}        | ${false}
        ${'**/*.md'} | ${'fixtures'}           | ${'cspell.json'}        | ${true}
        ${'**'}      | ${'fixtures/reporting'} | ${'cspell.config.yaml'} | ${false}
    `('check all $files $root', async ({ files, root, rootConfig, expected }) => {
        const warnings: string[] = [];
        spyWarn.mockImplementation((_: string, msg: string) => warnings.push(msg));
        const context = createContextFromFile('pull_request.json', {
            INPUT_FILES: files,
            INPUT_INCREMENTAL_FILES_ONLY: 'false',
            INPUT_ROOT: path.resolve(sourceDir, root),
            INPUT_CONFIG: namedAndRootConfig(root, rootConfig),
        });
        await expect(action(context)).resolves.toBe(expected);
        expect(warnings).toMatchSnapshot();
        expect(spyStdout).toHaveBeenCalled();
    });

    test.each`
        files   | report       | root                    | expected
        ${'**'} | ${''}        | ${'fixtures/reporting'} | ${false}
        ${'**'} | ${'all'}     | ${'fixtures/reporting'} | ${false}
        ${'**'} | ${'simple'}  | ${'fixtures/reporting'} | ${false}
        ${'**'} | ${'typos'}   | ${'fixtures/reporting'} | ${false}
        ${'**'} | ${'flagged'} | ${'fixtures/reporting'} | ${false}
    `('check with report $report $files $root', async ({ files, report, root, expected }) => {
        const warnings: string[] = [];
        spyWarn.mockImplementation((_: string, msg: string) => warnings.push(msg));
        const context = createContextFromFile('pull_request.json', {
            INPUT_FILES: files,
            INPUT_INCREMENTAL_FILES_ONLY: 'false',
            INPUT_ROOT: path.resolve(sourceDir, root),
            INPUT_CONFIG: namedAndRootConfig(root, 'cspell.config.yaml'),
            INPUT_REPORT: report,
        });
        await expect(action(context)).resolves.toBe(expected);
        expect(warnings).toMatchSnapshot();
        expect(spyStdout).toHaveBeenCalled();
    });

    test.each`
        files              | incremental | suggestions | dot           | contextFile                                | expected
        ${'sampleCode/**'} | ${false}    | ${false}    | ${'explicit'} | ${'pull_request_with_files.json'}          | ${false}
        ${'sampleCode/**'} | ${false}    | ${true}     | ${'explicit'} | ${'pull_request_with_files.json'}          | ${false}
        ${'sampleCode/**'} | ${true}     | ${false}    | ${'explicit'} | ${'bad_params/bad_unsupported_event.json'} | ${false}
        ${''}              | ${true}     | ${false}    | ${'explicit'} | ${'bad_params/bad_unsupported_event.json'} | ${false}
        ${'**'}            | ${true}     | ${false}    | ${'explicit'} | ${'bad_params/bad_unsupported_event.json'} | ${false}
        ${''}              | ${false}    | ${false}    | ${'explicit'} | ${'pull_request_with_files.json'}          | ${false}
        ${''}              | ${false}    | ${false}    | ${''}         | ${'pull_request_with_files.json'}          | ${false}
        ${''}              | ${false}    | ${false}    | ${'true'}     | ${'pull_request_with_files.json'}          | ${false}
    `(
        'check files "$files" incremental: $incremental sugs: $suggestions $contextFile, dot: "$dot"',
        async ({ files, incremental, suggestions, contextFile, dot, expected }) => {
            const warnings: string[] = [];
            spyWarn.mockImplementation((_: string, msg: string) => warnings.push(msg));
            const params = {
                INPUT_FILES: files,
                INPUT_INCREMENTAL_FILES_ONLY: incremental ? 'true' : 'false',
                INPUT_CHECK_DOT_FILES: dot,
                INPUT_ROOT: path.resolve(sourceDir, 'fixtures'),
                INPUT_CONFIG: path.resolve(sourceDir, 'fixtures/cspell.json'),
                INPUT_SUGGESTIONS: suggestions ? 'true' : 'false',
            };
            const context = createContextFromFile(contextFile, params);
            await expect(action(context)).resolves.toBe(expected);
            expect(warnings).toMatchSnapshot();
            expect(spyLog.mock.calls).toMatchSnapshot();
            expect(spyStdout.mock.calls).toMatchSnapshot();
            expect(spyStdout.mock.calls.map((call) => call.join('').trim()).filter((a) => !!a)).toMatchSnapshot();
        },
    );

    test.each`
        files              | suggestions | inline       | contextFile                       | expected
        ${'sampleCode/**'} | ${true}     | ${'warning'} | ${'pull_request_with_files.json'} | ${false}
        ${'sampleCode/**'} | ${true}     | ${'error'}   | ${'pull_request_with_files.json'} | ${false}
        ${'sampleCode/**'} | ${true}     | ${'none'}    | ${'pull_request_with_files.json'} | ${false}
    `(
        'check files flag errors "$files" sugs: $suggestions $contextFile, "$inline"',
        async ({ files, suggestions, contextFile, inline, expected }) => {
            const warnings: string[] = [];
            spyWarn.mockImplementation((_: string, msg: string) => warnings.push(msg));
            const params = {
                INPUT_FILES: files,
                INPUT_INCREMENTAL_FILES_ONLY: 'false',
                INPUT_INLINE: inline,
                INPUT_ROOT: path.resolve(sourceDir, 'fixtures'),
                INPUT_CONFIG: path.resolve(sourceDir, 'fixtures/cspell.json'),
                INPUT_SUGGESTIONS: suggestions ? 'true' : 'false',
                INPUT_TREAT_FLAGGED_WORDS_AS_ERRORS: 'true',
            };
            const context = createContextFromFile(contextFile, params);
            await expect(action(context)).resolves.toBe(expected);
            expect(warnings).toMatchSnapshot();
            expect(spyLog.mock.calls).toMatchSnapshot();
            expect(spyStdout.mock.calls).toMatchSnapshot();
            expect(spyStdout.mock.calls.map((call) => call.join('').trim()).filter((a) => !!a)).toMatchSnapshot();
        },
    );
});

function cleanEnv() {
    delete process.env.GITHUB_ACTION;
    delete process.env.GITHUB_ACTOR;
    delete process.env.GITHUB_EVENT_NAME;
    delete process.env.GITHUB_EVENT_PATH;
    delete process.env.GITHUB_JOB;
    delete process.env.GITHUB_REF;
    delete process.env.GITHUB_RUN_ID;
    delete process.env.GITHUB_RUN_NUMBER;
    delete process.env.GITHUB_SHA;
    delete process.env.GITHUB_WORKFLOW;
    for (const key of Object.keys(process.env)) {
        if (key.startsWith('INPUT_')) {
            delete process.env[key];
        }
    }
}

/**
 * The config the fixture events name, followed by the config in `root`.
 */
function namedAndRootConfig(root: string, rootConfig: string): string {
    return ['./fixtures/cspell.json', path.resolve(sourceDir, root, rootConfig)].join('\n');
}

function createContextFromFile(filename: string, ...params: Record<string, string>[]): Context {
    return createContext(fetchGithubActionFixture(filename), ...params);
}

function createContext(...params: Record<string, string>[]): Context {
    Object.assign(process.env, ...params);
    setEnvIfNotExist('INPUT_ROOT', root);
    setEnvIfNotExist('INPUT_CONFIG', configFile);
    process.env.INPUT_CONFIG = extractConfigFiles(process.env.INPUT_CONFIG || configFile)
        .map((file) => path.resolve(root, file))
        .join('\n');

    const context = new Context();

    return context;
}

function setEnvIfNotExist(key: string, value: string) {
    if (process.env[key] === undefined) {
        process.env[key] = value;
    }
}
