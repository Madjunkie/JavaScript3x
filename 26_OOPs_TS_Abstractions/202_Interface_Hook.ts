// =============================================================
//  TOPIC: INTERFACE FOR A FUNCTION TYPE (202)
//  An interface does not only describe OBJECTS - it can also
//  describe a FUNCTION's shape: how many parameters, their
//  types, and the return type. Any function matching that
//  signature satisfies the interface.
//  Here TestHook is a CALLABLE interface: it takes one string
//  (a test name) and returns void (nothing). beforeEachHook and
//  afterEachHook are two functions that obey that rule - the
//  test-framework hooks beforeEach / afterEach in action.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

interface TestHook {
    (testName: string): void;
}

let beforeEachHook: TestHook = function (testName: string): void {
    console.log("[BEFORE] Setting up: " + testName);
}

let afterEachHook: TestHook = function (testName: string): void {
    console.log("[AFTER] Tearing down: " + testName);
};

beforeEachHook("Login Test");

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  interface TestHook { (testName: string): void; }
//    - A CALLABLE interface - note there is NO member name,
//      just (parameters): returnType. It describes a FUNCTION
//      signature, not an object shape.
//    - Contract: any TestHook is a function that accepts ONE
//      string argument and returns nothing (void).
//
//  let beforeEachHook: TestHook = function (testName: string): void {
//      console.log("[BEFORE] Setting up: " + testName);
//  }
//    - A real function assigned to a TestHook-typed variable.
//      It takes testName (string) and logs a BEFORE message.
//    - TypeScript checks the function against the interface:
//      one string parameter, void return - MATCH.
//
//  let afterEachHook: TestHook = function (testName: string): void {
//      console.log("[AFTER] Tearing down: " + testName);
//  };
//    - A second function with the SAME signature - the AFTER
//      hook. (Note the semicolon after the assignment - style.)
//
//  beforeEachHook("Login Test");
//    - CALLS the hook like an ordinary function.
//    - Because beforeEachHook is typed TestHook, TypeScript
//      knows it takes exactly one string. Passing "Login Test"
//      is valid.
//    - Output: [BEFORE] Setting up: Login Test
//
//  afterEachHook is defined but NEVER called - so its message
//  does NOT appear in the output.
//
//  Expected output of the whole file:
//    [BEFORE] Setting up: Login Test
//
//  WHY CALLABLE INTERFACES? They are the typed version of
//  callback/hook parameters: a runner can accept any TestHook
//  function and be sure it will be called correctly.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A SCHOOL BELL RINGER job: "whoever takes this job must ring
//  the bell once at the given time". The job describes the
//  ACTION, not the person. Anyone who can do exactly that can
//  be hired.
//  TestHook is the job ad: "a function that takes a test name
//  and does something with it". beforeEachHook and
//  afterEachHook are two hired workers - both match the job
//  description, and each does its own thing when called.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: a StringTransformer interface - takes a string,
// returns a string
interface StringTransformer {
    (input: string): string;
}
const shout: StringTransformer = function (input: string): string {
    return input.toUpperCase() + "!";
};
const whisper: StringTransformer = function (input: string): string {
    return input.toLowerCase() + "...";
};
console.log(shout("hello"));    // -> HELLO!
console.log(whisper("HELLO"));  // -> hello...

// Example 2: a Matcher interface used as a callback parameter
interface Matcher {
    (actual: number, expected: number): boolean;
}
function check(actual: number, expected: number, matcher: Matcher): void {
    console.log(matcher(actual, expected) ? "PASS" : "FAIL");
}
const equals: Matcher = function (a, b) { return a === b; };
const greaterThan: Matcher = function (a, b) { return a > b; };
check(5, 5, equals);         // -> PASS
check(10, 5, greaterThan);   // -> PASS
check(3, 5, greaterThan);    // -> FAIL
// One check() function, many pluggable matchers - the same
// idea assertion libraries (Chai, Jest expect) are built on.

// Example 3: a Hook-style interface where the parameter is
// optional data
interface Reporter {
    (testName: string, status?: string): void;
}
const consoleReporter: Reporter = function (testName: string, status?: string) {
    console.log("[" + (status || "INFO") + "] " + testName);
};
consoleReporter("login works");              // -> [INFO] login works
consoleReporter("login works", "PASS");      // -> [PASS] login works

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: hook functions as FIRST-CLASS values - stored in
// arrays and called in order (exactly how test frameworks
// register beforeEach hooks)
const hooks: TestHook[] = [beforeEachHook, afterEachHook];
hooks.forEach(function (hook) {
    hook("Order Test");
});
// -> [BEFORE] Setting up: Order Test
// -> [AFTER] Tearing down: Order Test

// Example 5: a runner that ACCEPTS hooks as parameters - the
// framework passes in whatever hooks the suite registered
function runTestWithHooks(
    testName: string,
    before: TestHook,
    after: TestHook
): void {
    before(testName);
    console.log("[RUN] executing: " + testName);
    after(testName);
}
runTestWithHooks("Payment Test", beforeEachHook, afterEachHook);
// -> [BEFORE] Setting up: Payment Test
// -> [RUN] executing: Payment Test
// -> [AFTER] Tearing down: Payment Test

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a mini TEST FRAMEWORK - hooks registered by name
// in a dictionary, driven by one run() function. This is the
// skeleton of real beforeEach/afterEach implementations.
interface TestHooks {
    before: TestHook;
    after: TestHook;
}
const defaultHooks: TestHooks = {
    before: function (testName: string): void {
        console.log("[HOOK before] " + testName);
    },
    after: function (testName: string): void {
        console.log("[HOOK after] " + testName);
    }
};
function runTest(testName: string, hooks: TestHooks = defaultHooks): void {
    hooks.before(testName);
    console.log(">>> Running " + testName);
    hooks.after(testName);
}
runTest("API: create user");
// -> [HOOK before] API: create user
// -> >>> Running API: create user
// -> [HOOK after] API: create user
runTest("UI: checkout", {
    before: function (t: string): void {
        console.log("[CUSTOM before] opening browser for " + t);
    },
    after: function (t: string): void {
        console.log("[CUSTOM after] closing browser for " + t);
    }
});
// -> [CUSTOM before] opening browser for UI: checkout
// -> >>> Running UI: checkout
// -> [CUSTOM after] closing browser for UI: checkout
// A suite can use the DEFAULT hooks or supply CUSTOM ones -
// the runner never changes.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: confusing a callable interface with an object
//     interface.
//     interface TestHook { (name: string): void; }  // callable
//     interface Obj { name: string; }               // object
//     The parentheses around the signature make it callable.
//  MISTAKE 2: mismatching the parameter count or type.
//     let h: TestHook = function () {};         // ERROR
//     let h: TestHook = function (n: number) {};// ERROR
//     The implementation must accept a string (extra optional
//     params are allowed; fewer/typed-differently are not).
//  MISTAKE 3: thinking afterEachHook's message prints.
//     afterEachHook is defined but NEVER CALLED in the teacher
//     code - only beforeEachHook("Login Test") runs, so only
//     the [BEFORE] line appears.
//  MISTAKE 4: forgetting the return type void.
//     A TestHook returning a value still satisfies the
//     interface (TS allows it) but callers must ignore it -
//     keep hooks void for clarity.
//  MISTAKE 5: calling the interface with new.
//     Callable interfaces describe FUNCTIONS - call them with
//     (), never with new (that is for constructors).
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Use callable interfaces for callback/hook signatures so
//    every registered hook is compile-time checked.
//  * Prefer a named interface (TestHook) over repeating inline
//    function types - it documents intent and can be reused.
//  * Keep hooks' signatures small: (testName: string) => void.
//    Add optional data only when needed.
//  * Type runner parameters with the hook interface
//    (runTestWithHooks(..., before: TestHook)) - callers can
//    then pass any matching function.
//  * A modern alternative is a TYPE ALIAS:
//    type TestHook = (testName: string) => void;
//    Both work; interfaces read better for documentation and
//    can be extended.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  The closest Java idea is a FUNCTIONAL INTERFACE - an
//  interface with ONE abstract method, usable as a lambda.
//
//  | Concept          | TypeScript          | Java               |
//  |------------------|---------------------|--------------------|
//  | Function type    | interface TestHook { (s: string): void; } | interface TestHook { void run(String s); } |
//  | Implement with   | function expression  | lambda (s) -> ...  |
//  | Built-in variant | (s: string) => void  | Consumer<String>   |
//
//  Similarities: both describe "a function taking X, returning
//  Y"; both allow anonymous implementations (arrow functions /
//  lambdas); both are used for callbacks and hooks.
//  Differences: TypeScript callable interfaces use CALL
//  SYNTAX ((...): type) and are structural - ANY matching
//  function is accepted. Java uses a method declaration
//  (void run(String s)) and requires the interface to have one
//  abstract method (SAM); Java is nominal. Java ships
//  java.util.function (Consumer, Function, Supplier);
//  TypeScript has built-in types like ReturnType but usually
//  you write your own small alias/interface.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What kind of thing does TestHook describe?
//     A: A FUNCTION - one that takes a string testName and
//        returns void (nothing).
//  Q2 (Beginner): What does this file print?
//     A: [BEFORE] Setting up: Login Test - only
//        beforeEachHook is called; afterEachHook is defined but
//        never invoked.
//  Q3 (Intermediate): How is a callable interface different
//     from an object interface?
//     A: A callable interface declares a signature in
//        parentheses: (testName: string): void - it types
//        FUNCTIONS. An object interface lists named members
//        that properties/methods must match.
//  Q4 (Intermediate): Can a function with extra optional
//     parameters satisfy a callable interface?
//     A: Yes - extra parameters are allowed as long as they
//        are optional or the function can still be called with
//        the interface's argument list.
//  Q5 (Senior SDET): Where do callable interfaces appear in
//     test frameworks?
//     A: Everywhere callbacks exist: beforeEach/afterEach
//     hooks, custom matchers, reporters, retry callbacks and
//     request interceptors. Typing them with an interface
//     means a suite cannot register a malformed hook - the
//     failure shows at compile time instead of mid-run.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the output of this file (only one line!) and
//       confirm by running it.
//    2. Call afterEachHook("Logout Test") and observe its
//       output.
//    3. Create a CleanupHook interface ((): void) and two
//       functions satisfying it.
//  2 MEDIUM:
//    4. Write a logHook(name, hook: TestHook) function that
//       prints "running hook..." then calls hook, and test it
//       with beforeEachHook.
//    5. Build a small hooks registry (Example 4) that stores
//       before/after arrays and runs them for two tests.
//  1 HARD:
//    6. Build the Example 6 mini-framework: defaultHooks +
//       runTest(testName, hooks?) + custom hooks for a UI
//       suite - then add a retry(fn: () => boolean, times:
//       number) helper typed with a callable interface.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. TestHook describes:
//     a) an object shape   b) a function signature
//     c) a class                                          -> b
//  2. beforeEachHook("Login Test") prints:
//     a) [AFTER] Tearing down: Login Test   b) [BEFORE]
//     Setting up: Login Test   c) nothing                 -> b
//  3. afterEachHook's message appears in the output because:
//     a) it is defined   b) it is called   c) it never
//     appears (never called)                              -> c
//  4. A callable interface member is written:
//     a) run(): void   b) (testName: string): void
//     c) testName: string                                 -> b
//  5. beforeEachHook is called like:
//     a) new beforeEachHook()   b) beforeEachHook("Login
//     Test")   c) beforeEachHook.call.method              -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright/Cypress hooks: beforeEach/afterEach callbacks
//    are exactly (testName or context) => void - typing them
//    keeps suite hooks consistent.
//  * Custom reporters: reporter interfaces typed as callables
//    plug into runners for CI dashboards.
//  * Assertion matchers: check(actual, expected, matcher) with
//    a callable Matcher interface is how Chai/Jest extend.
//  * Retry logic: retry(fn: () => boolean, times) callbacks
//    tame flaky tests with a typed contract.
//  * Request interception: Playwright page.route handlers and
//    API mocking libraries use the same callback pattern.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Callable interface = types a FUNCTION: interface TestHook
//    { (testName: string): void; } - no member name.
//  * beforeEachHook and afterEachHook both satisfy it: one
//    string param, void return.
//  * Only beforeEachHook("Login Test") is CALLED -> output is
//    just [BEFORE] Setting up: Login Test.
//  * Hooks can be stored in arrays, passed as arguments and
//    overridden per suite - the framework core of
//    beforeEach/afterEach.
//  * Type alias equivalent: type TestHook = (testName:
//    string) => void;
//  * Real use: hooks, matchers, reporters, retries, request
//    interception.
// =============================================================
