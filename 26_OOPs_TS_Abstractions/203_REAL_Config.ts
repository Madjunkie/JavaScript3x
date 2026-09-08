// =============================================================
//  TOPIC: INTERFACE FOR REAL TEST CONFIGURATION (203)
//  A REAL-WORLD use of interfaces: describing the CONFIG
//  object of an automation framework. One TestConfig shape is
//  used for BOTH local and CI environments - the compiler
//  guarantees every config has browser, headless and baseURL,
//  while timeout and retries stay optional.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

interface TestConfig {
    browser: string;
    headless: boolean;
    baseURL: string;
    timeout?: number;
    retries?: number;
}

let localConfig: TestConfig = {
    browser: "Chrome",
    headless: true,
    baseURL: "https://staging.app.com"
};


let ciConfig : TestConfig = {
    browser: "Firefox",
    headless: false,
    baseURL: "http://localhost:3000",
    timeout: 10000,
    retries: 3
};

console.log("CI:", ciConfig.browser, "| timeout:", ciConfig.timeout);
console.log("Local:", localConfig.browser, "| timeout:", localConfig.timeout);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  interface TestConfig {
//      browser: string;      // REQUIRED - which browser
//      headless: boolean;    // REQUIRED - headless mode or not
//      baseURL: string;      // REQUIRED - app under test
//      timeout?: number;     // OPTIONAL - wait timeout (ms)
//      retries?: number;     // OPTIONAL - retry count
//  }
//    - The CONTRACT every environment config must follow.
//    - Three required members + two optional (?).
//
//  let localConfig: TestConfig = { browser: "Chrome",
//  headless: true, baseURL: "https://staging.app.com" }
//    - The LOCAL config. It OMITS timeout and retries - valid,
//      because they are optional.
//    - Local runs use Chrome in headless mode against staging.
//
//  let ciConfig : TestConfig = { browser: "Firefox",
//  headless: false, baseURL: "http://localhost:3000",
//  timeout: 10000, retries: 3 }
//    - The CI config. It SUPPLIES timeout (10000 ms) and
//      retries (3) because CI runs are slower and flakier.
//    - Firefox, headed (false = a visible window), localhost.
//
//  console.log("CI:", ciConfig.browser, "| timeout:",
//  ciConfig.timeout);
//    -> CI: Firefox | timeout: 10000
//
//  console.log("Local:", localConfig.browser, "| timeout:",
//  localConfig.timeout);
//    -> Local: Chrome | timeout: undefined
//
//  KEY INSIGHT: ciConfig.timeout prints 10000 but
//  localConfig.timeout prints UNDEFINED - the property does
//  not exist on localConfig. The interface ALLOWS this because
//  timeout is optional; the code must handle undefined (that
//  is why frameworks apply a DEFAULT timeout when the config
//  omits one).
//
//  WHY THIS MATTERS (SDET): two environments, ONE shape. If a
//  teammate forgets baseURL, TypeScript rejects the config at
//  compile time - before it reaches CI.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A SCHOOL TRIP PERMISSION FORM: name (required), class
//  (required), and optional extra info like allergies or
//  emergency phone. Every student fills the SAME form; some
//  fill the optional parts, some do not.
//  TestConfig is the form every environment fills: browser,
//  headless and baseURL are required lines; timeout and
//  retries are the optional extras. Local fills fewer lines,
//  CI fills more - both use the same form, so nothing is
//  ever forgotten by accident.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: three more environments, same one interface
const devConfig: TestConfig = {
    browser: "Chrome",
    headless: false,
    baseURL: "http://localhost:3000"
};
const prodConfig: TestConfig = {
    browser: "Chrome",
    headless: true,
    baseURL: "https://app.com",
    timeout: 15000,
    retries: 2
};
console.log(prodConfig.baseURL);   // -> https://app.com
console.log(devConfig.timeout);    // -> undefined

// Example 2: a function that reads ANY TestConfig - with a
// DEFAULT applied when the optional value is missing
function launchWith(config: TestConfig): void {
    const waitTime = config.timeout === undefined ? 5000 : config.timeout;
    console.log(
        "Launching " + config.browser +
        " (headless: " + config.headless + ") on " + config.baseURL +
        " | wait: " + waitTime + "ms"
    );
}
launchWith(localConfig);
// -> Launching Chrome (headless: true) on https://staging.app.com
//    | wait: 5000ms
launchWith(ciConfig);
// -> Launching Firefox (headless: false) on
//    http://localhost:3000 | wait: 10000ms
// localConfig had no timeout -> the default 5000 was used.

// Example 3: spreading a BASE config and overriding fields -
// a common pattern for environment presets
const base: TestConfig = {
    browser: "Chrome",
    headless: true,
    baseURL: "https://staging.app.com",
    timeout: 8000
};
const smokeConfig: TestConfig = { ...base, retries: 1 };
const regressionConfig: TestConfig = { ...base, retries: 2, timeout: 20000 };
console.log(smokeConfig.retries);        // -> 1
console.log(regressionConfig.timeout);   // -> 20000
console.log(regressionConfig.baseURL);   // -> https://staging.app.com

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: refining the model - a UNION type for browser
// prevents typos like "Chrom" or "firefoxx"
interface StrictConfig {
    browser: "Chrome" | "Firefox" | "Safari" | "WebKit";
    headless: boolean;
    baseURL: string;
    timeout?: number;
    retries?: number;
}
const webkitConfig: StrictConfig = {
    browser: "WebKit",
    headless: true,
    baseURL: "https://staging.app.com"
};
// const bad: StrictConfig = { browser: "Opera", ... };
// -> ERROR: '"Opera"' is not assignable to the union type.

// Example 5: a per-SUITE override helper - spread + override
// lets individual suites tweak the global config safely
function forSuite(baseConfig: StrictConfig, overrides: Partial<StrictConfig>): StrictConfig {
    return { ...baseConfig, ...overrides };
}
const apiSuite = forSuite(webkitConfig, { retries: 4, timeout: 30000 });
console.log(apiSuite.browser + " retries=" + apiSuite.retries);
// -> WebKit retries=4
// Partial<StrictConfig> = every field OPTIONAL for the
// overrides object - built into TypeScript.

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a full SDET CONFIG LOADER - reads raw values,
// validates them against the interface, and centralises
// defaults. This is how real frameworks (Playwright config,
// custom runners) manage environments.
interface Environment {
    readonly name: string;
    config: TestConfig;
}
function loadConfig(envName: string, overrides?: Partial<TestConfig>): TestConfig {
    const defaults: TestConfig = {
        browser: "Chrome",
        headless: true,
        baseURL: "https://staging.app.com",
        timeout: 10000,
        retries: 2
    };
    const merged: TestConfig = { ...defaults, ...overrides };
    console.log(
        "[CONFIG] " + envName + " -> " + merged.browser +
        " | " + merged.baseURL + " | timeout " + merged.timeout +
        " | retries " + merged.retries
    );
    return merged;
}
const localRun = loadConfig("local", {
    browser: "Firefox",
    baseURL: "http://localhost:3000",
    headless: false
});
// -> [CONFIG] local -> Firefox | http://localhost:3000
//    | timeout 10000 | retries 2
const nightlyRun = loadConfig("nightly", { retries: 5, timeout: 60000 });
// -> [CONFIG] nightly -> Chrome | https://staging.app.com
//    | timeout 60000 | retries 5
// Every caller receives a COMPLETE TestConfig - the optional
// gaps are filled centrally, never in each test.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting a REQUIRED key.
//     const c: TestConfig = { browser: "Chrome" };  // ERROR
//     browser, headless AND baseURL are all required.
//  MISTAKE 2: reading an optional value without handling
//     undefined.
//     localConfig.timeout is undefined - multiplying or
//     comparing it yields NaN/false. Apply a default
//     (config.timeout ?? 5000 or the ternary in Example 2).
//  MISTAKE 3: typing browser as a plain string and allowing
//     typos.
//     browser: "Chrom" compiles fine with string. Use a union
//     ("Chrome" | "Firefox" | ...) to make typos errors.
//  MISTAKE 4: duplicating config interfaces per environment.
//     ONE TestConfig used by all environments is the point -
//     duplication drifts apart.
//  MISTAKE 5: spreading configs and accidentally overriding
//     with undefined.
//     { ...base, timeout: maybeUndefined } sets timeout to
//     undefined explicitly. Filter undefined keys first, or
//     build overrides conditionally.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Model the framework config as ONE interface; create one
//    object per environment (local/CI/prod/smoke).
//  * Mark genuinely optional knobs with ? and ALWAYS apply a
//    default where the value is read (central loader > per-
//    test null checks).
//  * Use UNION types for enumerations (browser, environment
//    name, log level) instead of free strings.
//  * Centralise merging: one loadConfig() that fills defaults
//    from Partial overrides keeps every caller consistent.
//  * Export the interface from a config module so tests,
//    helpers and CI scripts all import the same contract.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  In Java the same shape is a config POJO / record or a
//  properties-backed class.
//
//  | Concept        | TypeScript              | Java                  |
//  |----------------|-------------------------|------------------------|
//  | Config shape   | interface TestConfig     | class TestConfig / record |
//  | Optional field | timeout?: number         | Integer timeout (nullable) |
//  | Enum values    | "Chrome" | "Firefox"     | enum Browser          |
//  | Loader         | loadConfig(overrides)    | ConfigFactory / builder |
//
//  Similarities: both centralise configuration in typed
//  structures; both offer enums for fixed value sets; both
//  merge defaults with overrides (builder pattern in Java).
//  Differences: TS optional fields are cleaner than Java's
//  nullable wrappers; TS interfaces are erased and structural;
//  Java config classes usually come with builders, getters and
//  validation at runtime, while TS validates at COMPILE time
//  (plus small runtime checks when needed).
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does TestConfig describe?
//     A: The shape of an automation config: browser
//        (string), headless (boolean), baseURL (string), plus
//        OPTIONAL timeout and retries.
//  Q2 (Beginner): What does this file print?
//     A: CI: Firefox | timeout: 10000 and Local: Chrome |
//        timeout: undefined.
//  Q3 (Intermediate): Why is localConfig.timeout undefined?
//     A: Because timeout is optional (?) and localConfig never
//        sets it - the property simply does not exist.
//  Q4 (Intermediate): How do you give optional fields safe
//     defaults?
//     A: At one central point: config.timeout ?? 5000, or a
//        loader that spreads defaults then overrides
//        ({ ...defaults, ...overrides }).
//  Q5 (Senior SDET): Why is an interface better than a plain
//     object for framework config?
//     A: It turns config mistakes into COMPILE errors: a CI
//        pipeline missing baseURL fails in the build, not at
//        3am during a run. One shared interface also documents
//        every knob for the whole team and keeps local/CI/prod
//        configs structurally identical.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict this file's exact two console.log lines, then
//       run it and confirm.
//    2. Add a `video: boolean` optional field to TestConfig
//       and set it true in ciConfig only.
//    3. Create a safariConfig object (Safari, headless true,
//       baseURL "https://staging.app.com", timeout 9000).
//  2 MEDIUM:
//    4. Write launchWith(config) (Example 2) but read
//       config.timeout with the ?? operator instead of a
//       ternary.
//    5. Build StrictConfig with a browser union and a
//       forSuite() override helper; try a bad browser value in
//       a comment and note the error.
//  1 HARD:
//    6. Build the full loadConfig() environment system
//       (Example 6): defaults, Partial overrides, merged
//       output, and a runner function that launches any
//       Environment - then add a "smoke" preset that reuses it.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. Which fields are REQUIRED by TestConfig?
//     a) browser, headless, baseURL   b) all five
//     c) browser only                                  -> a
//  2. localConfig.timeout prints:
//     a) 0   b) undefined   c) 10000                   -> b
//  3. ciConfig.retries is:
//     a) undefined   b) 3   c) an error                -> b
//  4. The purpose of one shared TestConfig interface is:
//     a) faster runtime   b) compile-time safety for every
//     environment config   c) smaller files             -> b
//  5. To restrict browser to valid values you use:
//     a) string   b) a union type   c) any              -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright/Cypress configs: the framework config object
//    (browsers, baseURL, retries, timeout) maps 1:1 to a
//    TestConfig-style interface.
//  * Environment presets: dev/staging/prod configs all typed
//    by ONE interface - CI picks a preset, tests never branch
//    on environment strings.
//  * Parallel runners: per-worker config (browser, headless)
//    spread from a base object keeps workers isolated.
//  * Secrets/overrides: Partial<TestConfig> lets CLI flags or
//    env files override single keys safely.
//  * Onboarding: a new SDET reads ONE interface and knows
//    every knob the framework supports.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * TestConfig = browser (string), headless (boolean),
//    baseURL (string) REQUIRED; timeout?, retries? OPTIONAL.
//  * localConfig omits the optionals -> timeout is undefined.
//  * ciConfig sets timeout: 10000, retries: 3.
//  * File output: CI: Firefox | timeout: 10000 / Local:
//    Chrome | timeout: undefined.
//  * Handle undefined with defaults (?? 5000) at ONE central
//    loader, not per test.
//  * Union types ("Chrome" | "Firefox") beat plain strings for
//    browser values.
//  * Spread + Partial<TestConfig> = clean env/suite overrides.
//  * Real use: Playwright-style framework configs, env
//    presets, per-suite overrides.
// =============================================================
