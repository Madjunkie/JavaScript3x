// =============================================================
//  TOPIC: ES MODULES - DEFAULT EXPORT + NAMED EXPORT
//  (logs/logger.js)
//  A logger module - the classic "one main thing" module:
//    1. `log` (DEFAULT export) - logs one line:  [LOG] message
//    2. `logBetter` (NAMED export) - logs a fancier block
//  Imported by 157.js (which uses `log`).
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

// Default Export -> Export One Main Thing

// Logger -> Logger is a file which will help you to write logs to capture events and documents. It will help you to capture overall for debugging purposes also. It can give you warnings, errors, information, debugging information, and many more.

export default function log(message) {
    console.log("[LOG] " + message);
}


export function logBetter(message) {
    console.log("-----------");
    console.log("[LOGS] " + message);
    console.log("-----------");
}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  export default function log(message) { ... }
//    - DEFAULT export: a module can have AT MOST ONE default.
//    - The importer chooses the name:
//      import log from './logs/logger.js';   (teacher used this)
//      import anything from './logs/logger.js';  (also works)
//    - log(message) prints:  [LOG] message
//      Example: log("Starting") -> "[LOG] Starting"
//
//  export function logBetter(message) { ... }
//    - NAMED export - must be imported with its exact name:
//      import { logBetter } from './logs/logger.js';
//    - Prints a three-line block around the message:
//      -----------
//      [LOGS] message
//      -----------
//
//  Expected output when THIS file runs: none (no calls).
//  Calls happen in 157.js:
//    import log from './logs/logger.js';
//    log('Starting');   ->  [LOG] Starting
// =============================================================

// =============================================================
//  SECTION 2 - WHY A LOGGER IS USED IN AUTOMATION
//  Logs capture WHAT the test did and WHEN it failed:
//    [LOG] Starting the TC of the app.vwo.com
//    [LOG] Login page loaded
//    [LOG] ERROR - element not found: #username
//  A Senior SDET reads logs to debug CI failures without
//  re-running everything. Real frameworks use levels:
//  info, warn, error, debug (this chapter shows the idea).
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: export a WARN-style logger (named export).
// NOTE: a file may only have ONE default export - the
// teacher's `log` is the default here, so every extra logger
// must be a NAMED export (this one included).
export function warn(message) {
    console.log("[WARN] " + message);
}

// Example 2: export a named INFO logger
export function info(message) {
    console.log("[INFO] " + message);
}
// -> import { info } from './logs/logger.js';
//    info("Test started") -> "[INFO] Test started"

// Example 3: export a named ERROR logger
export function error(message) {
    console.log("[ERROR] " + message);
}
// -> error("Login failed") -> "[ERROR] Login failed"

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a logger that adds a timestamp - closer to real
// frameworks. new Date().toISOString() gives UTC time.
export function logWithTime(message) {
    const now = new Date().toISOString();
    console.log("[" + now + "] " + message);
}
// -> logWithTime("Checkout done")
// -> "[2026-08-29T12:00:00.000Z] Checkout done"  (timestamp)

// Example 5: a step logger that numbers the test steps.
// Lets you follow a test's flow in the CI log.
let stepNumber = 0;
export function step(message) {
    stepNumber = stepNumber + 1;
    console.log("STEP " + stepNumber + ": " + message);
}
// -> step("Open browser")  -> "STEP 1: Open browser"
// -> step("Login")         -> "STEP 2: Login"

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a mini log-level logger - the pattern used by
// production frameworks (winston, pino). Each level is a
// named export wrapping a shared private function.
function write(level, message) {
    console.log("[" + level + "] " + message);
}

export function debugLog(message) {
    write("DEBUG", message);
}
export function warnLog(message) {
    write("WARN", message);
}
export function failLog(message) {
    write("FAIL", message);
}
// -> debugLog("clicked #Login") -> "[DEBUG] clicked #Login"
// -> failLog("assertion failed") -> "[FAIL] assertion failed"

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: TWO default exports in one file.
//     Wrong:  export default function a() {}
//             export default function b() {}   // SyntaxError
//     Right:  one default; the rest named exports.
//  MISTAKE 2: importing the default without a name or with
//     braces.
//     Wrong:  import { log } from './logs/logger.js';
//             (log is the DEFAULT, not a named export)
//     Right:  import log from './logs/logger.js';
//  MISTAKE 3: wrong relative path. From 157.js the logger
//     lives in the logs/ subfolder:
//     Wrong:  import log from './logger.js';
//     Right:  import log from './logs/logger.js';
//  MISTAKE 4: forgetting that logBetter is a NAMED export.
//     Wrong:  import logBetter from './logs/logger.js';
//     Right:  import { logBetter } from './logs/logger.js';
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Use ONE default export per module (the "main thing"),
//    and named exports for the rest.
//  * Give loggers a LEVEL (info/warn/error) so failures are
//    easy to spot in CI logs.
//  * Never log passwords or tokens.
//  * Log the important test steps + the failure reason.
//  * Real projects use libraries (winston/pino) - the idea is
//    the same: one import, consistent format.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Default export is like Java's `public class` per file
//  convention; named exports are like public static methods.
//
//  | Concept            | JavaScript (ESM)            | Java                       |
//  |--------------------|------------------------------|----------------------------|
//  | Main export        | export default function log | public class Logger        |
//  | Named helper       | export function logBetter   | public static void logB()  |
//  | Import default     | import log from '...'       | import pkg.Logger;         |
//  | Import named       | import { logBetter }        | import static pkg.Logger.* |
//  | Private helper     | function write(...)         | private static void write  |
//
//  Similarities: both expose one "main" public entry point,
//  both keep helpers private.
//  Differences: JS default import can be named anything
//  (import x from); Java class name is fixed. JS logging is
//  console-based by default; Java uses java.util.logging or
//  log4j/slf4j. Java has compile-time checks; JS fails at
//  runtime import.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is a default export?
//     A: The single "main" export of a module. Imported
//        without braces and can be given any local name.
//  Q2 (Beginner): How do you import a default export?
//     A: import anyName from './module.js';
//  Q3 (Intermediate): Can a file have both a default and
//     named exports?
//     A: Yes - one default plus any number of named exports.
//  Q4 (Intermediate): Why did 157.js fail before package.json
//     had "type": "module"?
//     A: Node treated .js as CommonJS (require), which does
//        not understand import/export syntax.
//  Q5 (Senior SDET): How would you add logging to a
//     Playwright framework?
//     A: A logger module (default export) imported by helpers
//        and specs; log test steps, API status codes, and
//        failures with levels. Use testInfo attachments for
//        rich failure output.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create your own logger module with a default
//       function shout(message) that prints the message in
//       UPPERCASE.
//    2. Import the default logger into a new file and log
//       "Hello".
//    3. Call logBetter("Test") and observe the 3-line block.
//  2 MEDIUM:
//    4. Add a named export timer(message) that prints how
//       many milliseconds have passed since the module loaded.
//    5. Add a named export success(message) that prints
//       "[PASS] " + message.
//  1 HARD:
//    6. Build a Logger class-like module: a default object
//       { info(), warn(), error() } that also counts how many
//       errors were logged and exposes a count() named export.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. A module can have: a) many default exports
//     b) one default export  c) zero named exports only  -> b
//  2. import log from ... imports: a) the default export
//     b) a named export  c) all exports                   -> a
//  3. logBetter must be imported: a) as default
//     b) with braces  c) with require                      -> b
//  4. 157.js imports the logger using path: a) './logger.js'
//     b) './logs/logger.js'  c) '../logger.js'            -> b
//  5. log("Starting") prints: a) "Starting"  b) "[LOG] Starting"
//     c) "LOG: Starting"                                   -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: testInfo + custom logger for step-by-step
//    traceability in CI.
//  * Cypress: cy.log() is built-in, but teams add custom
//    loggers for API and data setup steps.
//  * API automation: log request method/URL and response
//    status for every call.
//  * Frameworks: winston/pino in Node backends; a wrapper
//    module keeps the format consistent.
//  * Debugging: a good log turns "test failed" into "failed
//    at STEP 3 because element #Login was not visible".
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Default export = the ONE main thing; import without
//    braces, name it anything: import log from '...'.
//  * Named exports = extra helpers; import with braces:
//    import { logBetter } from '...'.
//  * One default max per file; any number of named exports.
//  * Paths are relative: './logs/logger.js' from 157.js.
//  * package.json needs "type": "module".
//  * Logger pattern: [LEVEL] message - info/warn/error/fail.
//  * Real SDET use: step logs, CI debugging, API call logs,
//    Playwright/Cypress test traces.
// =============================================================
