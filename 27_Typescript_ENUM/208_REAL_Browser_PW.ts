// =============================================================
//  TOPIC: ENUM + SWITCH - BROWSER LAUNCHING (208)
//  The REAL Playwright-style use: a Browser enum feeding a
//  switch statement. Each browser member maps to the engine
//  Playwright actually launches (Chromium, Gecko, WebKit).
//  launchBrowser(Browser.Chrome) prints the matching launch
//  line - and the enum makes it impossible to pass a browser
//  that does not exist.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

enum Browser {
    Chrome = "chrome",
    Firefox = "firefox",
    Safari = "safari",
    Edge = "edge"
}
function launchBrowser(browser: Browser): void {
    switch (browser) {
        case Browser.Chrome:
            console.log("Launching Chromium (Chrome v120)");
            break;
        case Browser.Firefox:
            console.log("Launching Gecko (Firefox v115)");
            break;
        case Browser.Safari:
            console.log("Launching WebKit (Safari v17)");
            break;
        case Browser.Edge:
            console.log("Launching Chromium (Edge v120)");
            break;
    }
}

launchBrowser(Browser.Chrome);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  enum Browser { Chrome = "chrome", Firefox = "firefox",
//  Safari = "safari", Edge = "edge" }
//    - Four browser members. Values are lowercase strings -
//      the exact project names Playwright knows ("chrome",
//      "firefox", "safari", "edge" are real Playwright
//      browserType names).
//
//  function launchBrowser(browser: Browser): void { ... }
//    - Takes ONE parameter TYPED as Browser. Only the four
//      members can be passed - launchBrowser("opera") is a
//      compile error.
//
//  switch (browser) { ... }
//    - Checks which member was passed. Each case compares
//      against an enum member (Browser.Chrome etc.) - not raw
//      strings.
//    - Each case prints the Playwright ENGINE that backs the
//      browser:
//        Chrome/Edge -> Chromium engine
//        Firefox     -> Gecko engine
//        Safari      -> WebKit engine
//    - break ends each case so the switch does not fall
//      through to the next one.
//
//  launchBrowser(Browser.Chrome);
//    - Calls the function with Chrome.
//    - The switch matches Browser.Chrome -> prints:
//        -> Launching Chromium (Chrome v120)
//
//  Expected output:
//    Launching Chromium (Chrome v120)
//
//  WHY ENUM + SWITCH? The enum restricts the INPUTS; the
//  switch maps each input to its behaviour. Adding a browser
//  later = add a member + a case; the compiler (with strict
//  settings) reminds you if a case is missing.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A VENDING MACHINE with four labelled buttons. You press
//  CHROME and the machine dispenses the Chromium drink; press
//  FIREFOX and it dispenses Gecko. You can only press buttons
//  that exist on the machine.
//  Browser is the button panel; launchBrowser is the machine
//  inside. Press Browser.Chrome and the correct engine is
//  launched.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: launching every browser through the same function
launchBrowser(Browser.Firefox);
// -> Launching Gecko (Firefox v115)
launchBrowser(Browser.Safari);
// -> Launching WebKit (Safari v17)
launchBrowser(Browser.Edge);
// -> Launching Chromium (Edge v120)

// Example 2: a function that RETURNS the engine name instead
// of printing - reusable for config and logs
function engineFor(browser: Browser): string {
    switch (browser) {
        case Browser.Chrome:
            return "chromium";
        case Browser.Firefox:
            return "gecko";
        case Browser.Safari:
            return "webkit";
        case Browser.Edge:
            return "chromium";   // Edge is Chromium-based too
    }
}
console.log(engineFor(Browser.Firefox));   // -> gecko
console.log(engineFor(Browser.Chrome));    // -> chromium

// Example 3: collecting ALL browser values - for a drop-down
// list or a CLI option menu
const allBrowsers: string[] = Object.values(Browser);
console.log(allBrowsers);
// -> [ 'chrome', 'firefox', 'safari', 'edge' ]
// These lowercase values are exactly what a Playwright
// config or CLI flag would accept.

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: parsing a browser from a CONFIG value - config
// files and CLI flags arrive as strings ("firefox"); map them
// to the enum so the rest of the code is type-safe
function parseBrowser(raw: string): Browser {
    switch (raw) {
        case "chrome":
            return Browser.Chrome;
        case "firefox":
            return Browser.Firefox;
        case "safari":
            return Browser.Safari;
        case "edge":
            return Browser.Edge;
        default:
            throw new Error("Unsupported browser: " + raw);
    }
}
const chosen: Browser = parseBrowser("firefox");
launchBrowser(chosen);
// -> Launching Gecko (Firefox v115)

// Example 5: a BrowserLaunchConfig interface that uses the
// enum - the config can only hold valid browsers
interface BrowserLaunchConfig {
    browser: Browser;
    headless: boolean;
    viewport: string;
}
const ciConfig: BrowserLaunchConfig = {
    browser: Browser.Chrome,
    headless: true,
    viewport: "1920x1080"
};
function showConfig(config: BrowserLaunchConfig): void {
    console.log(
        config.browser + " headless=" + config.headless +
        " viewport=" + config.viewport
    );
}
showConfig(ciConfig);
// -> chrome headless=true viewport=1920x1080

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a Playwright-STYLE launcher - the enum drives
// which browser engine is started. In a real Playwright
// project, Browser.Chrome would map to
// chromium.launch() and Browser.Firefox to firefox.launch().
function launchPlaywrightStyle(browser: Browser): string {
    switch (browser) {
        case Browser.Chrome:
        case Browser.Edge:
            // both are Chromium-based in Playwright
            return "chromium.launch({ channel: '" + browser + "' })";
        case Browser.Firefox:
            return "firefox.launch()";
        case Browser.Safari:
            return "webkit.launch()";
    }
}
const projects = [
    { name: "smoke-chrome", browser: Browser.Chrome },
    { name: "regression-firefox", browser: Browser.Firefox },
    { name: "safari-suite", browser: Browser.Safari }
];
projects.forEach(function (p) {
    console.log(
        "Project " + p.name + " -> " + launchPlaywrightStyle(p.browser)
    );
});
// -> Project smoke-chrome -> chromium.launch({ channel: 'chrome' })
// -> Project regression-firefox -> firefox.launch()
// -> Project safari-suite -> webkit.launch()
// One enum, one switch - every project resolves to the right
// engine. Adding a browser = one member + one case.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: comparing the switch against raw strings.
//     case "chrome": inside a switch on Browser is a compile
//     error (or silently never matches). Always use
//     case Browser.Chrome:.
//  MISTAKE 2: forgetting break - fall-through.
//     Without break, Browser.Chrome would also run the
//     Firefox case. Every case needs break (or return).
//  MISTAKE 3: passing a plain string to launchBrowser.
//     launchBrowser("chrome") is a compile error - the
//     parameter type is Browser, not string. Parse config
//     strings with parseBrowser() first.
//  MISTAKE 4: assuming case order matters or that every case
//     needs a value check.
//     Switch jumps straight to the matching case - order does
//     not matter, and the enum guarantees one of the four.
//  MISTAKE 5: forgetting the enum VALUE ("chrome") is what
//     external tools need, not the NAME (Chrome).
//     A Playwright config wants "chrome" - Object.values or
//     the member value gives it.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Keep browser names as an enum so configs and launchers
//    share ONE definition.
//  * Switch on the enum member, never on the raw string.
//  * Always break (or return) in every case.
//  * Group related cases together (Chrome and Edge both map
//    to Chromium) - fall-through is intentional and readable
//    there.
//  * Use parseBrowser() at the system boundary (config file,
//    CLI) so invalid browser names fail fast with a clear
//    error.
//  * Let the enum value ("chrome") match the external tool's
//    expected string - Playwright's browserType names align.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept        | TypeScript                 | Java            |
//  |----------------|----------------------------|-----------------|
//  | Browser set    | enum Browser { Chrome = "chrome" } | enum Browser { CHROME } |
//  | Switch         | switch (browser) case Browser.Chrome: | switch (browser) case CHROME: |
//  | Engine map     | switch in a function        | method on enum  |
//  | Value          | Browser.Chrome -> "chrome"  | CHROME.name() -> "CHROME" |
//
//  Similarities: switch-on-enum is idiomatic in both; both
//  are compile-time safe; both group cleanly.
//  Differences: Java switch cases are UPPERCASE constants
//  (CHROME); TS members are PascalCase (Chrome). Java enums
//  can OWN the engine-mapping behaviour (a getEngine() method
//  on each constant); TS keeps the mapping in a switch outside
//  the enum. Java has no built-in "string value per constant"
//  without a field + constructor; TS members carry values
//  directly.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is the value of Browser.Firefox?
//     A: "firefox" - the lowercase project name.
//  Q2 (Beginner): What does launchBrowser(Browser.Chrome)
//     print?
//     A: Launching Chromium (Chrome v120) - Chrome runs on
//        the Chromium engine.
//  Q3 (Intermediate): Why can launchBrowser only receive the
//     four browsers?
//     A: The parameter is typed `browser: Browser`. Passing
//        any other string is a compile error - only enum
//        members satisfy the type.
//  Q4 (Intermediate): What is the purpose of break in each
//     case?
//     A: To stop fall-through. Without break, execution would
//        continue into the next case and print extra lines.
//  Q5 (Senior SDET): How is this enum used in a real
//     Playwright setup?
//     A: Browser values map directly to Playwright projects:
//     chromium for Chrome/Edge, firefox, webkit. A CI matrix
//     iterates the enum, launches each engine via the switch,
//     and the typed config prevents a typo'd browser from
//     reaching the runner.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's output, then run it.
//    2. Call launchBrowser for all four browsers.
//    3. Add a member Opera = "opera" plus a case printing
//       "Launching Chromium (Opera v106)".
//  2 MEDIUM:
//    4. Write engineFor() returning the engine name and test
//       all four browsers.
//    5. Build parseBrowser() and call launchBrowser with a
//       browser parsed from the string "safari".
//  1 HARD:
//    6. Build the Playwright-style project system (Example 6):
//       Browser enum, a projects array typed with the enum,
//       and a runner that launches each project - then add a
//       new browser and confirm the switch (with strict
//       checks) forces you to handle it.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. Browser.Chrome evaluates to:
//     a) "Chrome"   b) "chrome"   c) 0                -> b
//  2. launchBrowser(Browser.Chrome) prints:
//     a) Launching Chromium (Chrome v120)   b) Launching
//     Gecko   c) nothing                              -> a
//  3. launchBrowser("chrome") is:
//     a) fine   b) a compile error   c) a warning      -> b
//  4. Without break, a switch case would:
//     a) stop anyway   b) fall through to the next case
//     c) crash                                          -> b
//  5. Edge runs on the same engine as:
//     a) Firefox   b) Safari   c) Chrome              -> c
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: browser enum maps to chromium/firefox/
//    webkit launch calls; configs typed with it.
//  * CI browser matrix: one suite, four browsers - iterate
//    the enum in the pipeline.
//  * Cross-browser regression: the switch centralises which
//    engine each browser needs.
//  * Config validation: parseBrowser() fails fast on an
//    unsupported browser from YAML/CLI.
//  * Selenium-style projects: the same pattern maps enums to
//    WebDriver browser classes (ChromeDriver, FirefoxDriver).
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Browser enum: Chrome/Firefox/Safari/Edge -> lowercase
//    engine names.
//  * launchBrowser(browser: Browser) switches on the member
//    and prints the engine line.
//  * Chrome and Edge -> Chromium; Firefox -> Gecko; Safari ->
//    WebKit.
//  * Switch compares enum members, never raw strings; every
//    case needs break/return.
//  * Enum-typed parameters reject invalid browsers at compile
//    time.
//  * Parse config strings via parseBrowser() with a clear
//    error on unknown values.
//  * File output: Launching Chromium (Chrome v120).
// =============================================================
