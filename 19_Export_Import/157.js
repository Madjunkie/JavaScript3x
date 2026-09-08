// =============================================================
//  TOPIC: ES MODULES - DEFAULT IMPORT (157.js)
//  This file imports the DEFAULT export from
//  './logs/logger.js' (the log function) and calls it.
//  The teacher's original also leaves a commented hint about
//  Linux commands for SDETs (preserved below).
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

// import { logBetter } from './logs/logger.js';
import log from './logs/logger.js';
log('Starting');

// logBetter("Starting the TC of the app.vwo.com");

// Linux Commands, naviagte -> .. / ./ .. cd, dir, ls, pwd.
// SDET Masterclass - Sperate Session 30+ Commands Watch

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  // import { logBetter } from './logs/logger.js';
//    - COMMENTED OUT. This WOULD import the named export
//      logBetter (the fancier 3-line logger). The teacher
//      left it as an alternative to try.
//
//  import log from './logs/logger.js';
//    - DEFAULT import - NO braces.
//    - `log` is the local name we choose for the module's
//      default export (which is `log` in logger.js).
//    - './logs/logger.js' is the RELATIVE path: from 157.js
//      we go INTO the logs/ subfolder.
//
//  log('Starting');
//    - Calls the imported function with "Starting".
//    - logger.js prints:  [LOG] Starting
//
//  // logBetter("Starting the TC of the app.vwo.com");
//    - COMMENTED OUT alternative: the named import version.
//    - If both lines were active, it would print:
//      -----------
//      [LOGS] Starting the TC of the app.vwo.com
//      -----------
//
//  // Linux Commands, naviagte -> .. / ./ .. cd, dir, ls, pwd.
//  // SDET Masterclass - Sperate Session 30+ Commands Watch
//    - The teacher's notes: file navigation (.. parent,
//      ./ current) and a reminder for a Linux commands
//      session. Preserved verbatim (including typos).
//
//  Expected output:
//    [LOG] Starting
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: import the SAME default under a different name
// (the default import name is your choice)
import myLogger from './logs/logger.js';
myLogger("Test case started");
// -> [LOG] Test case started

// Example 2: use the named export logBetter as the teacher
// showed in the commented line
import { logBetter } from './logs/logger.js';
logBetter("Starting the TC of the app.vwo.com");
// -> -----------
// -> [LOGS] Starting the TC of the app.vwo.com
// -> -----------

// Example 3: combine default + named imports from one module
import logAgain, { info } from './logs/logger.js';
logAgain("Step 1 done");
info("Step 2 done");
// -> [LOG] Step 1 done
// -> [INFO] Step 2 done

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: build an SDET-style test-flow log with the
// step logger from logger.js
import { step } from './logs/logger.js';
step("Open browser");
step("Login as admin");
step("Verify dashboard title");
// -> STEP 1: Open browser
// -> STEP 2: Login as admin
// -> STEP 3: Verify dashboard title

// Example 5: log an error path with the error logger
import { error } from './logs/logger.js';
error("Element #Login not found");
// -> [ERROR] Element #Login not found

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a mini test wrapper - log start/end around an
// action, the pattern used in real framework hooks.
import { failLog, debugLog } from './logs/logger.js';
function runCheck(name, passed) {
    debugLog("check: " + name);
    if (passed) {
        log("PASS - " + name);
    } else {
        failLog("FAIL - " + name);
    }
}
runCheck("login flow", true);
runCheck("payment flow", false);
// -> [DEBUG] check: login flow
// -> [LOG] PASS - login flow
// -> [DEBUG] check: payment flow
// -> [FAIL] FAIL - payment flow

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: importing the default WITH braces.
//     Wrong:  import { log } from './logs/logger.js';
//             -> SyntaxError: does not provide an export
//                named 'log'
//     Right:  import log from './logs/logger.js';
//  MISTAKE 2: wrong relative path (forgetting logs/).
//     Wrong:  import log from './logger.js';
//     Right:  import log from './logs/logger.js';
//  MISTAKE 3: two default imports from two modules into the
//     same name.
//     Wrong:  import log from './a.js';
//             import log from './b.js';   // collision
//     Right:  import log from './a.js';
//             import logB from './b.js';
//  MISTAKE 4: running without "type": "module".
//     Node: Cannot use import statement outside a module.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Default import: pick a clear local name (log, logger).
//  * Put imports at the top of the file.
//  * Use named imports for extra helpers (logBetter, info).
//  * Keep the path relative and exact: './logs/logger.js'.
//  * Log steps + pass/fail so CI logs tell the story.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  Default import is like Java's single public class per
//  file + `import pkg.Logger;` and calling Logger.log(...).
//
//  | Concept          | JavaScript (ESM)            | Java                          |
//  |------------------|-----------------------------|-------------------------------|
//  | Main import      | import log from '...'       | import pkg.Logger;            |
//  | Call             | log("msg")                  | Logger.log("msg")             |
//  | Named helper     | import { logBetter }        | import static pkg.Logger.logB; |
//  | Module path      | './logs/logger.js'          | package + class name          |
//  | Private names    | not exported                | private members               |
//
//  Similarities: one main entry point per file/class; extra
//  helpers are opt-in; private members stay hidden.
//  Differences: JS default import can be named ANYTHING
//  locally; Java class name is fixed. Java resolves imports
//  at compile time; JS at module load.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is a default import?
//     A: Importing a module's single main export without
//        braces: import log from './logs/logger.js'.
//  Q2 (Beginner): Why does log('Starting') print [LOG]?
//     A: log is logger.js's default function, which prefixes
//        every message with "[LOG] ".
//  Q3 (Intermediate): Default vs named import syntax?
//     A: Default: import x from. Named: import { x } from.
//  Q4 (Intermediate): Why is './logs/logger.js' correct from
//     this folder?
//     A: Relative path: 157.js is in 19_Export_Import/ and
//        logger.js is in the logs/ subfolder.
//  Q5 (Senior SDET): How would you use a logger in a real
//     Playwright framework?
//     A: One logger module imported by helpers and specs;
//        log steps, API statuses, and failures with levels;
//        attach details via testInfo for CI reports.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Import the default logger under the name logger and
//       log "Hello World".
//    2. Import logBetter and log "Login test".
//    3. Import info and log "Data loaded".
//  2 MEDIUM:
//    4. Import step and log a 4-step checkout flow.
//    5. Import logWithTime and log "API called".
//  1 HARD:
//    6. Write a runSuite(tests) wrapper that logs each test
//       start with step(), runs it, and logs PASS/FAIL with
//       failLog - then run two fake tests through it.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. import log from ... is a: a) default import
//     b) named import  c) namespace import                  -> a
//  2. log('Starting') prints: a) Starting  b) [LOG] Starting
//     c) [LOGS] Starting                                    -> b
//  3. The correct path from 157.js is: a) './logger.js'
//     b) './logs/logger.js'  c) '../logs/logger.js'        -> b
//  4. import { log } would: a) work  b) throw SyntaxError
//     c) print nothing                                      -> b
//  5. logBetter prints: a) one line  b) a 3-line block
//     c) nothing                                            -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright hooks: beforeAll/afterAll log the suite
//    start/end using a default logger.
//  * Cypress: custom loggers wrap cy.log for consistent
//    output in the command log.
//  * API automation: log request + response status per call.
//  * CI debugging: [LOG]/[INFO]/[ERROR] lines make failures
//    findable in thousands of log lines.
//  * Frameworks: winston/pino follow the same default-export
//    pattern (import logger from '...').
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * Default import: import name from './path.js' - no braces.
//  * Named import: import { name } from './path.js'.
//  * Both can be combined: import a, { b } from './path.js'.
//  * Path from 157.js to logger: './logs/logger.js'.
//  * log() -> [LOG] message; logBetter() -> 3-line block.
//  * The teacher's commented Linux notes: .. / ./ / cd /
//    dir / ls / pwd - SDET session topic.
//  * Output of this file: [LOG] Starting (+ added examples).
//  * Real use: step logs, pass/fail logs, CI debugging.
// =============================================================
