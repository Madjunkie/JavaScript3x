// =============================================================
//  TOPIC: ES MODULES - NAMED IMPORTS (155.js)
//  This file IMPORTS from './testutil.js':
//    1. BASE_URL               (a named constant)
//    2. formatUpperCaseString  (a named function)
//  Then it USES them. The export side lives in testutil.js.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

import { BASE_URL, formatUpperCaseString } from './testutil.js';

console.log(BASE_URL);

let result = formatUpperCaseString("Pramod");
console.log(result);

// console.log(fname);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  import { BASE_URL, formatUpperCaseString } from './testutil.js';
//    - `import` pulls names OUT of another module.
//    - The braces { } mean NAMED imports: the names must
//      match the exports in testutil.js exactly.
//    - './testutil.js' is the RELATIVE path - same folder.
//    - This line does not run the code yet - it just makes
//      BASE_URL and formatUpperCaseString available here.
//
//  console.log(BASE_URL);
//    - Prints the imported constant: "https://app.vwo.com"
//    - Because it was exported from testutil.js, we can read
//      it here even though it was created in another file.
//
//  let result = formatUpperCaseString("Pramod");
//    - Calls the imported function with the string "Pramod".
//    - The function returns "PRAMOD" (uppercase).
//    - `result` stores that returned value.
//
//  console.log(result);
//    - Prints "PRAMOD".
//
//  // console.log(fname);
//    - COMMENTED OUT - the teacher's hint.
//    - fname exists in testutil.js but was NOT exported.
//    - If uncommented, Node throws:
//      ReferenceError: fname is not defined
//      because private module names are invisible here.
//
//  Expected output:
//    https://app.vwo.com
//    PRAMOD
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: import ONE more named export from testutil.js
import { formatEmail } from './testutil.js';
console.log(formatEmail("Madhu"));
// -> madhu@testmail.com

// Example 2: import the boolean helper and use it in an if
import { isTestNameValid } from './testutil.js';
if (isTestNameValid("login")) {
    console.log("Test name is valid");
}
// -> Test name is valid

// Example 3: import a constant and use it in a string
import { ENV } from './testutil.js';
console.log("Running on env: " + ENV);
// -> Running on env: staging

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: import the TEST_USERS object and read a user
import { TEST_USERS } from './testutil.js';
console.log(TEST_USERS.admin.username);
// -> admin@vwo.com

// Example 5: use an imported function to build a test title
import { buildTestTitle } from './testutil.js';
console.log(buildTestTitle("login"));
// -> LOGIN - Test

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: the "imports are live bindings" idea.
// Named imports are LIVE VIEWS of the exporting module:
// if testutil.js later changes BASE_URL, this file sees the
// new value (imports are not copies). For immutable strings
// this matters little, but for exported objects/arrays it
// does - both files share the SAME object.
import { TEST_CONFIG } from './utils.js';
console.log(TEST_CONFIG.browser + " headless=" + TEST_CONFIG.headless);
// -> chromium headless=true
// (Also shows importing from a SECOND module - the same
//  named-import syntax works for utils.js.)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: importing a name that was not exported.
//     Wrong:  import { fname } from './testutil.js';
//             -> SyntaxError: does not provide an export
//     Right:  fname must first be exported (export let fname)
//             or simply not imported at all.
//  MISTAKE 2: forgetting the braces for named imports.
//     Wrong:  import BASE_URL from './testutil.js';
//             (that syntax is for DEFAULT exports)
//     Right:  import { BASE_URL } from './testutil.js';
//  MISTAKE 3: wrong path (missing ./ or wrong folder).
//     Wrong:  import ... from 'testutil.js';
//     Right:  import ... from './testutil.js';
//  MISTAKE 4: running the file without "type": "module".
//     Node throws: Cannot use import statement outside a
//     module. package.json in this folder fixes it.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Import only what you use - clean and explicit.
//  * Group imports at the TOP of the file (already done).
//  * Use descriptive names; alias when names collide (see
//    156_test.js).
//  * Keep relative paths correct: './testutil.js'.
//  * For many helpers from one module, you may import them
//    all on one line: import { a, b, c } from '...'.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  import { x } from './testutil.js' is like Java's
//  static import of a utility class member.
//
//  | Concept          | JavaScript (ESM)            | Java                          |
//  |------------------|-----------------------------|-------------------------------|
//  | Import constant  | import { BASE_URL }         | import static TestUtil.BASE_URL|
//  | Import function  | import { formatUpperCase }  | import static TestUtil.format  |
//  | Call             | formatUpperCaseString("x")  | TestUtil.formatUpperCase("x")  |
//  | Private member   | not exported -> invisible   | private -> invisible          |
//  | Module file      | './testutil.js'             | package + class               |
//
//  Similarities: both make selected members visible to other
//  files; both keep private members hidden.
//  Differences: JS imports names directly (no class prefix);
//  Java static imports are optional (TestUtil.x still works).
//  Java resolves imports at compile time; JS resolves them
//  when the module loads (runtime).
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does import { BASE_URL } do?
//     A: Pulls the exported name BASE_URL from testutil.js
//        into this file so it can be used here.
//  Q2 (Beginner): What happens if fname is not exported?
//     A: It cannot be imported; using it throws
//        ReferenceError: fname is not defined.
//  Q3 (Intermediate): Named vs default import?
//     A: Named: import { x } - exact name required. Default:
//        import x - any local name, only one per module.
//  Q4 (Intermediate): Are imports copies or live bindings?
//     A: Live bindings - the importing file sees changes made
//        in the exporting module (for objects/arrays).
//  Q5 (Senior SDET): Why keep test config in a module?
//     A: One source of truth. All specs import BASE_URL from
//        the same module; changing the env updates every test
//        without editing each spec.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Import formatUpperCaseString and print your name in
//       uppercase.
//    2. Import BASE_URL and print it in a sentence.
//    3. Import ENV and print it.
//  2 MEDIUM:
//    4. Import TEST_USERS and print the viewer's password.
//    5. Import formatAndValidateTestName from utils.js and
//       print the result for "dashboard".
//  1 HARD:
//    6. Import createTestUser from utils.js, create a user
//       with role "viewer", and print only the username and
//       role.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. Named imports use: a) { }  b) ( )  c) no braces  -> a
//  2. console.log(BASE_URL) prints: a) https://app.vwo.com
//     b) https://api.example.com  c) undefined          -> a
//  3. formatUpperCaseString("Pramod") returns: a) Pramod
//     b) PRAMOD  c) pramod                             -> b
//  4. Uncommenting // console.log(fname); would cause:
//     a) prints Pramod  b) ReferenceError  c) nothing  -> b
//  5. import ... from 'testutil.js' (no ./) is: a) valid
//     b) a path error  c) the default import           -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: import { test, expect } from
//    '@playwright/test' - the SAME named-import syntax.
//  * Spec files import helpers/config from utils modules.
//  * Cypress specs: import { login } from '../support'.
//  * API tests: import { authToken } from './api-helpers'.
//  * The pattern: shared code is exported once and imported
//    by every spec - no globals, no copy-paste.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * import { name1, name2 } from './file.js' - named
//    imports must match the exports.
//  * './' means "same folder" - relative path.
//  * The imported function/constant is used exactly like a
//    local one.
//  * Non-exported names (fname) are invisible - ReferenceError.
//  * Named vs default: { x } vs x.
//  * Imports are live bindings, not copies.
//  * package.json needs "type": "module".
//  * Playwright/Cypress use the same import syntax.
// =============================================================
