// =============================================================
//  TOPIC: OBJECTS — a config object (add / update / delete keys)
//  This is EXACTLY how Playwright / Selenium / Cypress store
//  test settings: one object, and we edit it as we go.
//  delete config.browser  -> removes the key entirely.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

let config = {};
config.browser = "Chrome";
config.timeout = 3000;
config.timeout = 5000; // latest
console.log(config);
delete config.browser;
console.log(config);

// =============================================================
//  SECTION 1 - WHAT HAPPENED ABOVE?
//  {}            -> empty object
//  .browser      -> "Chrome" added
//  .timeout      -> 3000 added, then OVERWRITTEN to 5000
//  console.log   -> { browser: 'Chrome', timeout: 5000 }
//  delete        -> browser removed
//  console.log   -> { timeout: 5000 }
// =============================================================

// =============================================================
//  SECTION 2 - WHY CONFIG OBJECTS ARE SO COMMON
//  In real test frameworks, a config object holds settings that
//  tests read everywhere:
// =============================================================

let playwrightConfig = {
    browser: "chromium",
    headless: true,
    viewport: { width: 1280, height: 720 }
};

playwrightConfig.headless = false;              // update a value
playwrightConfig.timeout = 30_000;              // add a new key
delete playwrightConfig.viewport;               // remove a key

console.log(playwrightConfig);
// { browser: 'chromium', headless: false, timeout: 30000 }

// =============================================================
//  SECTION 3 - CHECK IF A KEY EXISTS (before reading it)
//  Avoid "undefined" surprises in tests:
// =============================================================

console.log("browser" in playwrightConfig);   // true
console.log("viewport" in playwrightConfig);  // false (was deleted)
console.log(playwrightConfig.viewport);       // undefined (safe to check)

// =============================================================
//  SECTION 4 - BEGINNER EXAMPLES
// =============================================================

// Example 1: empty config, add settings one by one
let appConfig = {};
appConfig.env = "staging";
appConfig.url = "https://staging.example.com";
console.log(appConfig);   // { env: 'staging', url: 'https://staging.example.com' }

// Example 2: update a setting (later value wins)
let retry = { attempts: 3 };
retry.attempts = 5;
console.log(retry.attempts);   // 5

// Example 3: delete a key, then check it's gone
let temp = { a: 1, b: 2 };
delete temp.a;
console.log("a" in temp);      // false
console.log(temp);             // { b: 2 }

// =============================================================
//  SECTION 5 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: merge configs (defaults + overrides)
let defaults = { browser: "chrome", headless: true, timeout: 5000 };
let userOverride = { headless: false };
let merged = { ...defaults, ...userOverride };
console.log(merged);
// { browser: 'chrome', headless: false, timeout: 5000 }

// Example 5: read config safely (avoid crash)
console.log(merged.browser ?? "unknown");   // chrome (?? = fallback)

// =============================================================
//  SECTION 6 - ADVANCED EXAMPLE
//  A config manager function (encapsulation pattern)
// =============================================================

function createConfig(initial) {
    let data = { ...initial };
    return {
        get(key) {
            return data[key];
        },
        set(key, value) {
            data[key] = value;
        },
        remove(key) {
            delete data[key];
        },
        all() {
            return data;
        }
    };
}

let cfg = createConfig({ browser: "chrome", headless: true });
cfg.set("timeout", 10_000);       // add
cfg.set("browser", "firefox");    // update
cfg.remove("headless");           // delete
console.log(cfg.all());
// { browser: 'firefox', timeout: 10000 }

// =============================================================
//  BEST PRACTICES
//  * Use delete to truly remove a key; setting null keeps the key.
//  * Check existence with "key" in obj before reading.
//  * Merge with { ...defaults, ...override } - later wins.
//  * Use ?? to give a fallback when a key may be missing.
//  * Group related settings in ONE config object (easy to pass around).
// =============================================================

// =============================================================
//  COMMON BEGINNER MISTAKES
//  MISTAKE 1: config.browser = null to delete -> key still exists.
//     Correct: delete config.browser
//  MISTAKE 2: reading config.missingKey directly -> undefined surprises.
//     Correct: "missingKey" in config  or  config.missingKey ?? fallback
//  MISTAKE 3: editing the shared defaults object by mistake:
//     const cfg = defaults; cfg.timeout=1;  // changes defaults too!
//     Correct: const cfg = { ...defaults };
// =============================================================

// =============================================================
//  INTERVIEW QUESTIONS
//  Beginner: How do you delete a property?
//  Answer: delete obj.key.
//  Intermediate: What's the difference between null and delete?
//  Answer: null keeps the key (value null); delete removes the key.
//  Senior SDET: How would you design a config that tests can
//  read but not accidentally mutate?
//  Answer: createConfig() pattern - private data + get/set methods.
// =============================================================

// =============================================================
//  PRACTICE EXERCISES
//  3 EASY:
//    1. Make an empty config, add browser & timeout, print it.
//    2. Update timeout, then delete browser, print it.
//    3. Check if "timeout" exists with the in operator.
//  2 MEDIUM:
//    4. Merge {a:1, b:2} and {b:3} and print the result.
//    5. Use ?? to print "default" when a key is missing.
//  1 HARD:
//    6. Build createConfig() and add a reset() method that
//       restores the original initial values.
// =============================================================

// =============================================================
//  MINI QUIZ (answers at the end)
//  1. delete obj.key: a) removes key b) sets null c) error     -> a
//  2. obj.key = null leaves: a) key b) nothing c) error        -> a
//  3. "browser" in config checks: a) value b) key existence
//     c) length                                                -> b
//  4. {...defaults, ...override} -> later wins? a) yes b) no   -> a
//  5. config.missing ?? "x" gives: a) "x" b) undefined c) error -> a
// =============================================================

// =============================================================
//  REAL PROJECT USAGE (SDET)
//  * Playwright config file is one big exported object.
//  * Selenium capabilities: { browserName, headless } object.
//  * Cypress env: Cypress.env() returns a config object.
//  * Node.js: dotenv config, app settings objects.
//  * Automation frameworks: browser, env, retry, timeout settings.
// =============================================================

// =============================================================
//  REVISION NOTES (one page)
//  * Add: obj.key = value.  Update: obj.key = newValue.
//  * Remove: delete obj.key (null is not removal).
//  * Check: "key" in obj.
//  * Fallback: obj.key ?? "default".
//  * Merge: { ...defaults, ...override }.
//  * Encapsulation: createConfig() hides the data behind methods.
//  * Real use: test framework configs, browser capabilities.
// =============================================================
