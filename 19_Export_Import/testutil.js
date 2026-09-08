// =============================================================
//  TOPIC: ES MODULES - EXPORT (testutil.js)
//  A "test utility" module - the SDET-style twin of utils.js.
//  It exports:
//    1. BASE_URL constant (named export)
//    2. formatUpperCaseString function (named export)
//    3. fname variable - NOT exported (private to this file)
//  Files that import from here: 155.js, 156_test.js.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

export let BASE_URL = "https://app.vwo.com";

export function formatUpperCaseString(sname) {
    return sname.toUpperCase();
}

let fname = "Pramod";

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  export let BASE_URL = "https://app.vwo.com";
//    - NAMED export of a string constant.
//    - The app under test in the teacher's examples (VWO).
//    - Imported by 155.js and 156_test.js.
//
//  export function formatUpperCaseString(sname) { ... }
//    - NAMED export of a function.
//    - Takes a name and returns it UPPERCASE:
//      "Pramod" -> "PRAMOD".
//    - Used by 155.js as a formatting helper.
//
//  let fname = "Pramod";
//    - NO export keyword -> PRIVATE to this module.
//    - 155.js has `// console.log(fname);` at the end - if
//      that line were uncommented it would throw
//      `ReferenceError: fname is not defined`, because fname
//      is not exported and not imported. That commented line
//      is the teacher's hint that fname is NOT accessible.
//
//  Expected output when THIS file runs: none (no console.log).
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: export a test-environment config
export const ENV = "staging";
// -> import { ENV } from './testutil.js';

// Example 2: export a small data-formatting helper
export function formatEmail(user) {
    return user.toLowerCase() + "@testmail.com";
}
// -> formatEmail("Madhu") returns "madhu@testmail.com"

// Example 3: export a boolean helper (test guards)
export function isTestNameValid(name) {
    return name.length > 0;
}
// -> isTestNameValid("login") returns true

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: export an object of reusable test credentials.
// NOTE: in a real project, secrets live in env variables,
// not in source code - this is a learning example only.
export const TEST_USERS = {
    admin: { username: "admin@vwo.com", password: "Admin@123" },
    viewer: { username: "viewer@vwo.com", password: "View@123" }
};
// -> TEST_USERS.admin.username -> "admin@vwo.com"

// Example 5: export a function that USES another exported
// function - modules can build on each other.
export function buildTestTitle(rawName) {
    return formatUpperCaseString(rawName) + " - Test";
}
// -> buildTestTitle("login") returns "LOGIN - Test"

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: export a function that returns a PAGE OBJECT
// factory for automation. This is the bridge from modules to
// the Page Object Model used in Playwright/Cypress/Selenium.
export function createLoginPage(page) {
    return {
        goto: async () => page.goto(BASE_URL + "/login"),
        fillUsername: async (u) => page.fill("#username", u),
        fillPassword: async (p) => page.fill("#password", p),
        submit: async () => page.click("#Login")
    };
}
// -> import { createLoginPage } from './testutil.js';
//    const loginPage = createLoginPage(page);
//    await loginPage.goto();
//    await loginPage.fillUsername("admin@vwo.com");
//    await loginPage.fillPassword("Admin@123");
//    await loginPage.submit();
// (Requires Playwright's page object - runs under
//  npx playwright test, not plain node.)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: expecting fname to be visible in 155.js.
//     Wrong:  console.log(fname);   // ReferenceError
//     Right:  export let fname = "Pramod";  then
//             import { fname } from './testutil.js';
//  MISTAKE 2: importing a named export without braces.
//     Wrong:  import BASE_URL from './testutil.js';
//     Right:  import { BASE_URL } from './testutil.js';
//  MISTAKE 3: naming collisions - BOTH utils.js and
//     testutil.js export BASE_URL.
//     Wrong:  importing both as BASE_URL in one file.
//     Right:  alias one of them (see 156_test.js: `as`).
//  MISTAKE 4: assuming this file prints something when run.
//     It only exports - run 155.js/156_test.js to see output.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Export constants with const when they never change.
//  * Keep test data (TEST_USERS) separate from helpers.
//  * Prefix generic helpers (format, build, is) so imports
//    read clearly: formatEmail, isTestNameValid.
//  * Do not export everything - export only what other files
//    actually use (fname stays private).
//  * Never hard-code real passwords in exported modules.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  testutil.js is like a Java utility class with static
//  methods (e.g. TestUtil.BASE_URL, TestUtil.formatEmail).
//
//  | Concept          | JavaScript (ESM)          | Java (static utility class)    |
//  |------------------|---------------------------|--------------------------------|
//  | Shared constant  | export const BASE_URL     | public static final String    |
//  | Shared method    | export function f() {}    | public static String f() {}   |
//  | Import           | import { f } from '...'   | import pkg.TestUtil;           |
//  | Call             | f(...)                    | TestUtil.f(...)                |
//  | Private member   | let fname (no export)     | private static String fname   |
//
//  Similarities: both explicitly control visibility, both
//  group reusable logic in one place.
//  Differences: Java calls via class name (TestUtil.f());
//  JS imports the name directly (f()). Java is statically
//  typed; JS is dynamic. Java's visibility is checked at
//  compile time; JS fails at runtime import.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is a test utility module?
//     A: A file that exports reusable helpers (constants,
//        formatters, data) used by test files.
//  Q2 (Beginner): Why can 155.js not access fname?
//     A: fname has no export keyword, so it is private to
//        testutil.js. 155.js can only see exported names.
//  Q3 (Intermediate): utils.js and testutil.js both export
//     BASE_URL. How do you import both in one file?
//     A: Use aliases: import { BASE_URL as a } from
//        './utils.js'; import { BASE_URL as b } from
//        './testutil.js';
//  Q4 (Intermediate): What happens if you import a name that
//     is not exported?
//     A: A SyntaxError at load time: "The requested module
//        does not provide an export named ...".
//  Q5 (Senior SDET): Where do shared helpers belong in a
//     Playwright framework?
//     A: In a support/utils folder as small modules - one for
//        config, one for data, one for formatting - imported
//        by specs. Keeps specs readable and reusable across
//        suites.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Export a constant SUITE_NAME = "Smoke".
//    2. Export a function lowerCaseName(name).
//    3. Import formatUpperCaseString in a new file and print
//       "pramod" -> "PRAMOD".
//  2 MEDIUM:
//    4. Export a function loginPayload(email, password) that
//       returns an object for an API request.
//    5. Export a ROLES array with 3 roles and print its length
//       from another file.
//  1 HARD:
//    6. Build a createTestUser(page) factory like
//       createLoginPage that also has a logout() action, then
//       import and call it in a test file.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. fname in testutil.js is: a) exported  b) private
//     c) global                                                  -> b
//  2. formatUpperCaseString("Pramod") returns: a) "Pramod"
//     b) "PRAMOD"  c) "pramod"                                   -> b
//  3. To import BASE_URL from utils and testutil you must:
//     a) alias with `as`  b) delete one  c) rename the files  -> a
//  4. A module with no console.log prints: a) nothing
//     b) an error  c) "undefined"                                -> a
//  5. The commented `// console.log(fname);` in 155.js would:
//     a) print Pramod  b) throw ReferenceError  c) print null  -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright/Cypress: helpers like formatTestName are
//    imported by every spec to build readable test titles.
//  * API automation: exported payload builders produce
//    request bodies for login/order/user endpoints.
//  * Page Object Model: exported factory functions
//    (createLoginPage) wrap a page and its actions.
//  * Test data modules: one module per domain (users,
//    products, orders) keeps data out of the specs.
//  * Configuration: BASE_URL, ENV, credentials live in a
//    config module so tests never hard-code URLs.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * testutil.js = export side: constants + helper functions.
//  * export let/function = named exports; import with { }.
//  * let fname (no export) stays PRIVATE - import fails.
//  * Two modules may export the same name - alias with `as`.
//  * Modules print nothing when run; importers print.
//  * SDET pattern: config, data, helpers, and page factories
//    as small reusable modules.
// =============================================================
