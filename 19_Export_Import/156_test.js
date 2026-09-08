// =============================================================
//  TOPIC: ES MODULES - IMPORT ALIASES (`as`) (156_test.js)
//  This file imports the SAME name (BASE_URL) from TWO
//  different modules:
//    utils.js     -> BASE_URL = "https://api.example.com"
//    testutil.js  -> BASE_URL = "https://app.vwo.com"
//  Aliasing with `as` lets both exist in one file.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

import { BASE_URL as bul_util, formatTestName } from "./utils.js";
import { BASE_URL as bul_testtul } from "./testutil.js";

console.log(bul_util);
console.log(bul_testtul);
console.log(formatTestName("login"));

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  import { BASE_URL as bul_util, formatTestName } from "./utils.js";
//    - `as bul_util` renames BASE_URL locally to bul_util.
//    - formatTestName is imported normally (no collision).
//    - Now bul_util === utils.js's "https://api.example.com".
//
//  import { BASE_URL as bul_testtul } from "./testutil.js";
//    - testutil.js ALSO exports BASE_URL - but renamed to
//      bul_testtul here, so no conflict with bul_util.
//    - bul_testtul === "https://app.vwo.com".
//
//  console.log(bul_util);
//    - Prints: https://api.example.com
//
//  console.log(bul_testtul);
//    - Prints: https://app.vwo.com
//
//  console.log(formatTestName("login"));
//    - Calls utils.js's helper: "TC_" + "LOGIN"
//    - Prints: TC_LOGIN
//
//  Expected output:
//    https://api.example.com
//    https://app.vwo.com
//    TC_LOGIN
//
//  Note: "bul_util" / "bul_testtul" are the teacher's alias
//  names (short for "built util" / "built testutil") -
//  preserved exactly, typo style included.
// =============================================================

// =============================================================
//  SECTION 2 - WHY ALIASES EXIST (the collision problem)
//
//  Without `as`, importing both modules would fail:
//    import { BASE_URL } from "./utils.js";
//    import { BASE_URL } from "./testutil.js";  // ERROR
//    -> SyntaxError: Identifier 'BASE_URL' has already
//       been declared
//
//  The alias gives each import a UNIQUE local name:
//    bul_util     -> utils.js BASE_URL
//    bul_testtul  -> testutil.js BASE_URL
//
//  This is exactly how SDETs combine multiple config or
//  helper modules that happen to use the same name.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: alias a function import too
import { formatTestName as makeName } from "./utils.js";
console.log(makeName("checkout"));
// -> TC_CHECKOUT

// Example 2: alias a constant from testutil.js
import { ENV as environment } from "./testutil.js";
console.log("Environment: " + environment);
// -> Environment: staging

// Example 3: alias makes the local meaning clearer
import { formatUpperCaseString as upper } from "./testutil.js";
console.log(upper("madhu"));
// -> MADHU

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: import a whole module's namespace with `* as`
// (the "namespace import" - every export under one object)
import * as utils from "./utils.js";
console.log(utils.BASE_URL);
console.log(utils.formatTestName("payment"));
// -> https://api.example.com
// -> TC_PAYMENT

// Example 5: alias + destructure style - pick a config value
import { TEST_CONFIG as config } from "./utils.js";
console.log(config.baseURL + " retries=" + config.retries);
// -> https://app.vwo.com retries=2

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: namespace import of BOTH modules - the clean
// way to use two modules that export the same names.
import * as utilsNS from "./utils.js";
import * as testutilNS from "./testutil.js";
console.log(utilsNS.BASE_URL + "  |  " + testutilNS.BASE_URL);
// -> https://api.example.com  |  https://app.vwo.com
// No aliases needed - the namespace objects keep them apart.

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: importing two same-named exports without `as`.
//     Wrong:  import { BASE_URL } from "./utils.js";
//             import { BASE_URL } from "./testutil.js";
//             -> SyntaxError: Identifier 'BASE_URL' has
//                already been declared
//     Right:  alias at least one of them with `as`.
//  MISTAKE 2: writing `as` in the wrong order.
//     Wrong:  import { as bul_util BASE_URL } ...
//     Right:  import { BASE_URL as bul_util } ...
//  MISTAKE 3: using the ORIGINAL name after aliasing.
//     Wrong:  import { BASE_URL as bul_util } ...
//             console.log(BASE_URL);   // ReferenceError
//     Right:  console.log(bul_util);
//  MISTAKE 4: thinking `as` changes the export.
//     It does NOT - the exported name stays BASE_URL; only
//     THIS file's local name changes.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Alias only when needed (collisions or clarity).
//  * Use readable aliases: baseURLApi, baseURLApp instead of
//    bul_util - but preserve the teacher's names here.
//  * For many imports from one module, prefer `import * as
//    name` to keep the code tidy.
//  * Keep aliases consistent across the file.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  `as` is like Java's `import pkg.Class as Alias` (used in
//  some JVM languages) - Java itself does not alias imports
//  natively; you fully-qualify or use a wrapper.
//
//  | Concept           | JavaScript (ESM)            | Java                          |
//  |-------------------|-----------------------------|-------------------------------|
//  | Alias import      | import { x as y }          | (no native alias; use FQN)    |
//  | Namespace import  | import * as utils          | import pkg.utils.*;           |
//  | Same name 2 mods  | alias one with `as`         | fully-qualified name pkg1.X   |
//  | Wildcard          | * as utils                  | import pkg.*                  |
//
//  Similarities: both can bring in many names under one
//  prefix (namespace/wildcard imports).
//  Differences: Java has no `as` keyword; collisions are
//  solved with fully-qualified names. JS aliasing is a
//  runtime/local rename; Java wildcard imports can still
//  collide and need qualification.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does `as` do in an import?
//     A: Gives the imported name a different LOCAL name.
//  Q2 (Beginner): Why alias BASE_URL here?
//     A: Both utils.js and testutil.js export BASE_URL; two
//        same-named imports would collide.
//  Q3 (Intermediate): import * as utils vs import { x }?
//     A: * as brings the whole module under one object
//        (utils.x); { x } imports just one name.
//  Q4 (Intermediate): Does `as` change the exporting module?
//     A: No - it only changes the local name in this file.
//  Q5 (Senior SDET): When would a framework use aliases?
//     A: When combining multiple config/helper modules that
//        export the same name (e.g., two BASE_URL from dev
//        and staging configs, or two login helpers).
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Alias formatTestName as formatTC and print it for
//       "home".
//    2. Alias ENV as currentEnv and print it.
//    3. Print both BASE_URLs using the teacher's aliases.
//  2 MEDIUM:
//    4. Use `import * as t` for testutil.js and print
//       t.BASE_URL and t.formatUpperCaseString("vwo").
//    5. Import DEFAULT_TIMEOUT_MS from utils.js with an
//       alias and print "Timeout: 5000ms".
//  1 HARD:
//    6. Import TEST_CONFIG from utils.js and TEST_USERS from
//       testutil.js, then print the baseURL and the admin
//       username together on one line using aliases.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. bul_util holds: a) https://api.example.com
//     b) https://app.vwo.com  c) undefined               -> a
//  2. bul_testtul holds: a) https://api.example.com
//     b) https://app.vwo.com  c) TC_LOGIN                -> b
//  3. formatTestName("login") returns: a) login
//     b) TC_LOGIN  c) LOGIN                              -> b
//  4. Two same-named imports without `as` cause:
//     a) a SyntaxError  b) a warning  c) no problem      -> a
//  5. import * as utils gives: a) one name  b) all exports
//     c) the default only                                -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: import { test, expect } from
//    '@playwright/test' and alias your own helpers to avoid
//    clashes (e.g., import { test as base } ...).
//  * Multiple environments: dev/staging config modules both
//    export BASE_URL - alias them per env.
//  * Page Objects: several pages may export `LoginPage`;
//    alias or namespace-import them.
//  * API helpers: auth helpers from different services may
//    share names - aliases keep specs unambiguous.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * import { X as Y } - local rename, export unchanged.
//  * Two same-named imports collide -> alias one (or both).
//  * import * as ns - whole module under one object.
//  * The teacher's aliases: bul_util (utils), bul_testtul
//    (testutil) - kept verbatim.
//  * Output: api.example.com, app.vwo.com, TC_LOGIN.
//  * Real use: configs, page objects, helper modules that
//    share names.
// =============================================================
