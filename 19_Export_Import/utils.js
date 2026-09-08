// =============================================================
//  TOPIC: ES MODULES - EXPORT (utils.js)
//  This file is the EXPORT side of the lesson.
//  It hands out reusable pieces to other files:
//    1. A BASE_URL constant        (named export)
//    2. formatTestName function    (named export)
//    3. formatTestName2 function   (named export)
//    4. A commented-out LoginPage class (teacher's preview)
//  Other files use `import { ... } from './utils.js'`.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

export let BASE_URL = "https://api.example.com";

export function formatTestName(name) {
    return "TC_" + name.toUpperCase();
}

export function formatTestName2(name) {
    return "TC_" + name.toUpperCase();
}

// export class LoginPage {
//   constructor(page) { this.page = page; }
//   async login(u, p) { /* ... */ }
//   async openBrowser(u, p) { /* ... */ }
//   async closerBrowser(u, p) { /* ... */ }
//    async clickElement(u, p) { /* ... */ }
// }

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  export let BASE_URL = "https://api.example.com";
//    - `export` marks the name so OTHER files can import it.
//    - `let` creates a mutable variable. (const is usually
//      preferred for config values that never change.)
//    - It is a NAMED export: the importer must know the exact
//      name `BASE_URL`.
//
//  export function formatTestName(name) { ... }
//    - A NAMED export of a function.
//    - Takes one argument `name`, returns "TC_" + the name in
//      UPPERCASE. Example: "login" -> "TC_LOGIN".
//    - This is how SDETs build reusable test-name helpers.
//
//  export function formatTestName2(name) { ... }
//    - Same body as formatTestName - a duplicate helper in the
//      original teacher code. It is preserved as-is; in real
//      frameworks one version would be kept (DRY principle).
//
//  export class LoginPage { ... }  (COMMENTED OUT)
//    - The teacher's preview of a Page Object Model class.
//    - It is commented out, so it exports NOTHING.
//    - It shows what a future chapter (Classes/OOP) will add:
//      a reusable login page with async browser actions.
//    - Note: "closerBrowser" (typo) is preserved verbatim.
//
//  Expected output when THIS file runs: none (no console.log).
//  The file only EXPORTS. Output appears in the files that
//  IMPORT from it (155.js, 156_test.js).
// =============================================================

// =============================================================
//  SECTION 2 - WHY MODULES EXIST (the problem they solve)
//
//  Without modules every script shares ONE global scope:
//    global.js          ->  let BASE_URL = "x";  (global)
//    other-file.js      ->  let BASE_URL = "y";  (COLLISION!)
//
//  Modules give every file its OWN scope:
//    utils.js           ->  export let BASE_URL = "x";
//    testutil.js        ->  export let BASE_URL = "y";  (safe)
//    Both can exist because each module is isolated.
//
//  You choose exactly what each file shares with `export`,
//  and exactly what it receives with `import`.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: export a simple constant (like a test config)
export const DEFAULT_TIMEOUT_MS = 5000;
// Other files: import { DEFAULT_TIMEOUT_MS } from './utils.js';

// Example 2: export a calculator-style helper
export function add(a, b) {
    return a + b;
}
// -> add(2, 3) returns 5 (no print - it RETURNS the value)

// Example 3: export a greeting builder
export function buildGreeting(name) {
    return "Hello, " + name + "!";
}
// -> buildGreeting("Madhu") returns "Hello, Madhu!"

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: config object + helper - the typical test-utils
// pattern. One object keeps related settings together.
export const TEST_CONFIG = {
    baseURL: "https://app.vwo.com",
    browser: "chromium",
    headless: true,
    retries: 2
};
// -> Importers read TEST_CONFIG.browser etc. - no magic strings
//    scattered across test files.

// Example 5: validate a test name before formatting it.
// Shows that an exported function may use OTHER exported
// functions - modules compose together.
export function formatAndValidateTestName(name) {
    if (!name) {
        return "TC_INVALID_EMPTY_NAME";
    }
    return formatTestName(name);   // reuses the teacher's helper
}
// -> formatAndValidateTestName("login") returns "TC_LOGIN"
// -> formatAndValidateTestName("")    returns "TC_INVALID_EMPTY_NAME"

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: export a "test-data factory" - a function that
// RETURNS fresh test data each call. A real SDET pattern used
// to avoid sharing mutable data between tests.
export function createTestUser(overrides = {}) {
    const defaultUser = {
        username: "admin@vwo.com",
        password: "Admin@123",
        role: "admin"
    };
    return { ...defaultUser, ...overrides };
}
// -> createTestUser()                       returns the defaults
// -> createTestUser({ role: "viewer" })     returns defaults
//    with only the role replaced (spread/rest behaviour)

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: mixing named exports and default exports in the
//     import line.
//     Wrong:  import BASE_URL from './utils.js';
//             (works only for DEFAULT exports)
//     Right:  import { BASE_URL } from './utils.js';
//  MISTAKE 2: forgetting `export` - the name stays private to
//     this file and the import fails with a SyntaxError.
//     Wrong:  let BASE_URL = "x";   (no export keyword)
//     Right:  export let BASE_URL = "x";
//  MISTAKE 3: exporting two names that collide on import:
//     utils.js and testutil.js BOTH export BASE_URL.
//     import { BASE_URL } from './utils.js';
//     import { BASE_URL } from './testutil.js';  // ERROR!
//     Right:  rename one side with `as` (see 156_test.js):
//     import { BASE_URL as bul_util } from './utils.js';
//  MISTAKE 4: using `export` on a line, then `import` the
//     wrong way:
//     Wrong:  export const x = 1;  ...  import { x } - fine -
//             but import x from ... is WRONG (no default here)
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Prefer `const` for exported constants (BASE_URL, config).
//  * One module = one responsibility: utils for helpers,
//    config for settings, logger for logging.
//  * Export small, focused functions (formatTestName) instead
//    of one giant function.
//  * Don't duplicate helpers (formatTestName vs
//    formatTestName2) - keep one (DRY).
//  * Never export secrets/credentials from a module that is
//    committed to git.
//  * In Playwright, shared helpers live in a `utils/` or
//    `support/` folder and are imported by every spec.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  ES modules are conceptually similar to Java's
//  packages + classes with public/static members.
//
//  | Concept           | JavaScript (ESM)          | Java                          |
//  |-------------------|---------------------------|-------------------------------|
//  | Share a constant  | export let BASE_URL       | public static final String    |
//  | Share a function  | export function f() {}    | public static void f() {}     |
//  | Import one name   | import { f } from '...'   | import pkg.Class.f;           |
//  | Import with alias | import { f as g }        | import pkg.Class as X; (rare) |
//  | Private by default| anything not exported     | private members               |
//  | Default export    | export default log        | one public class per file     |
//
//  Similarities: both explicitly declare what is public
//  (export / public), both give files their own namespace.
//  Differences: Java is compile-time checked and needs a
//  build step; JS modules resolve at runtime in Node. Java
//  classes bundle data + behaviour; JS modules are just
//  scoped files. Java `import` is static; JS can also do
//  dynamic `import()` (lazy loading).
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does `export` do?
//     A: It makes a name (variable/function/class) available
//        to other files. Without it the name is file-private.
//  Q2 (Beginner): What is a named export?
//     A: An export that has a specific name - the importer
//        must use that exact name inside { }.
//  Q3 (Intermediate): What is the difference between
//     `export let` and `export const`?
//     A: Both are named exports; const cannot be reassigned.
//        Constants/config should use const.
//  Q4 (Intermediate): Why do imports fail when the file is
//     plain .js without "type": "module"?
//     A: Node treats .js as CommonJS by default; import/export
//        syntax needs module mode (see package.json).
//  Q5 (Senior SDET): How would you structure reusable test
//     utilities for Playwright using modules?
//     A: A utils/ folder with small modules (config, data,
//        helpers, logger); each spec imports only what it
//        needs. This keeps specs readable, avoids globals,
//        and makes the framework scalable.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Export a constant APP_NAME = "VWO Test Suite".
//    2. Export a function double(n) that returns n * 2.
//    3. Import BASE_URL in a new file and print it.
//  2 MEDIUM:
//    4. Export a function isValidEmail(email) that returns
//       true/false using a simple includes("@") check.
//    5. Create an exported TEST_DATA object with 2 users and
//       print one of them from another file.
//  1 HARD:
//    6. Export createTestUser-like factory for an ORDER object
//       with defaults + overrides, then import it in a test
//       file and create 3 different orders.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. `export` makes a name: a) private  b) importable by
//     other files  c) global to the OS                    -> b
//  2. A named export is imported with: a) import x from
//     b) import { x } from  c) require(x)                 -> b
//  3. utils.js BASE_URL and testutil.js BASE_URL can both
//     exist because: a) modules have own scope  b) JS allows
//     duplicates  c) one is deleted                       -> a
//  4. Without "type": "module", Node treats .js as:
//     a) CommonJS  b) Python  c) JSON                     -> a
//  5. The commented-out LoginPage class exports: a) a class
//     b) nothing  c) a function                           -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright specs: import { test, expect } from
//    '@playwright/test'; import { BASE_URL } from utils.
//  * Cypress: import { loginHelper } from './support'.
//  * Test data: one module per data set (users, products).
//  * Page Objects: one module per page class, exported and
//    imported by specs.
//  * API tests: exported request helpers for auth tokens.
//  * The pattern is always the same: export the reusable
//    piece once, import it everywhere.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Module = one file with its OWN scope (no globals).
//  * export marks names for sharing; everything else stays
//    private.
//  * Named export: export let x / export function f().
//  * Import named: import { x, f } from './utils.js'.
//  * Alias: import { x as y } - solves name collisions.
//  * package.json needs "type": "module" for ESM syntax.
//  * Constants should use const; export const.
//  * Keep modules small and single-purpose (config, utils,
//    logger, data).
//  * Real SDET use: reusable helpers, config, test data,
//    Page Objects, Playwright/Cypress imports.
// =============================================================
