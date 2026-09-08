// =============================================================
//  TOPIC: CLASS IMPLEMENTING AN INTERFACE (204)
//  `implements` is how a CLASS promises to fulfil an
//  interface: "this class WILL have every member the interface
//  declares". The compiler then checks the class and errors if
//  anything is missing.
//  Here TestCase implements Excetable (the teacher's spelling
//  of "Executable" - preserved): it must provide name, run()
//  and getStatus(). The class adds real behaviour on top of
//  the contract.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

interface Excetable{
    name: string;
    run(): void;
    getStatus(): string;
}

class TestCase implements Excetable{
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    run(): void {
        console.log("[RUN] " + this.name);
    }
    getStatus(): string {
        return "PASS";
    }
}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  interface Excetable {
//      name: string;
//      run(): void;
//      getStatus(): string;
//  }
//    - The CONTRACT. Any Excetable must have:
//        - name: a string property
//        - run(): a method returning nothing (void)
//        - getStatus(): a method returning a string
//    - ("Excetable" = a typo for "Executable" - the teacher's
//      spelling, preserved. It still compiles fine; it is just
//      a name.)
//
//  class TestCase implements Excetable {
//    - The class DECLARES it will satisfy Excetable.
//    - From now on the compiler checks: name? run()?
//      getStatus()? If any is missing or mistyped -> error.
//
//  name: string;
//    - A FIELD declaration. In TypeScript, class fields must
//      be declared before they are used (unlike plain JS,
//      where this.name would be created on the fly).
//
//  constructor(name: string) { this.name = name; }
//    - The constructor RECEIVES the name and stores it in
//      this.name. This is what satisfies the interface's name
//      member.
//
//  run(): void { console.log("[RUN] " + this.name); }
//    - Implements the run() contract - prints "[RUN] <name>".
//    - Note the method does NOT return anything: void matches.
//
//  getStatus(): string { return "PASS"; }
//    - Implements the getStatus() contract - always returns
//      the string "PASS".
//    - A real TestCase would return PASS/FAIL/SKIP based on
//      the actual run result.
//
//  IMPORTANT: NO object is created and no method is called in
//  this file - so running it prints NOTHING. It is a
//  declaration + definition demo (the examples below show
//  real output).
//
//  FIELD DECLARATION RULE: `name: string;` at class level is
//  REQUIRED TypeScript syntax. In the constructor,
//  this.name = name would be an ERROR without that
//  declaration (or without a parameter property
//  constructor(public name: string)).
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A COMPANY HIRES a "Tester" with a job contract: the tester
//  must HAVE a name, must RUN tests, and must REPORT a status.
//  The contract (interface) lists the duties; the person
//  (class) signs it with `implements` and then actually does
//  the work.
//  TestCase signed Excetable: it has a name, it can run(), and
//  it can report getStatus(). The interface guarantees any
//  other code can trust a TestCase to do those three things.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: creating and USING the teacher's TestCase class
const loginTest = new TestCase("login_test");
const checkoutTest = new TestCase("checkout_test");
loginTest.run();                 // -> [RUN] login_test
console.log("Status:", loginTest.getStatus());
// -> Status: PASS
checkoutTest.run();              // -> [RUN] checkout_test

// Example 2: another class implementing the SAME interface -
// different behaviour, same contract
class SmokeTest implements Excetable {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    run(): void {
        console.log("[SMOKE] running " + this.name);
    }
    getStatus(): string {
        return "SMOKE PASS";
    }
}
const smoke = new SmokeTest("homepage");
smoke.run();                     // -> [SMOKE] running homepage
console.log(smoke.getStatus());  // -> SMOKE PASS

// Example 3: an interface with MORE members - a fuller test
// contract
interface FullTest {
    name: string;
    priority: number;
    run(): void;
    getStatus(): string;
}
class PriorityTest implements FullTest {
    name: string;
    priority: number;
    constructor(name: string, priority: number) {
        this.name = name;
        this.priority = priority;
    }
    run(): void {
        console.log("[RUN P" + this.priority + "] " + this.name);
    }
    getStatus(): string {
        return this.priority === 1 ? "CRITICAL PASS" : "PASS";
    }
}
const p1 = new PriorityTest("payment", 1);
p1.run();                        // -> [RUN P1] payment
console.log(p1.getStatus());     // -> CRITICAL PASS

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a class can implement MULTIPLE interfaces (comma-
// separated) - contract composition
interface Named {
    name: string;
}
interface Runnable {
    run(): void;
}
class BatchJob implements Named, Runnable {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    run(): void {
        console.log("[JOB] " + this.name + " started");
    }
}
const job = new BatchJob("nightly-regression");
job.run();                       // -> [JOB] nightly-regression started

// Example 5: using the INTERFACE as the variable type -
// polymorphism. The variable type is Excetable, the object is
// a TestCase (or SmokeTest) - any implementation fits.
function executeAndReport(executable: Excetable): void {
    executable.run();
    console.log("Reported: " + executable.getStatus());
}
executeAndReport(new TestCase("api_test"));
// -> [RUN] api_test
// -> Reported: PASS
executeAndReport(new SmokeTest("smoke_test"));
// -> [SMOKE] running smoke_test
// -> Reported: SMOKE PASS
// One function, ANY Excetable implementation - the framework
// does not care which concrete class it receives.

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a mini SDET TEST RUNNER - TestCase implementations
// are collected in an array typed with the INTERFACE, then a
// runner executes and reports every one. This is the essence
// of JUnit/TestNG/Playwright-style execution.
interface ExecutableTest {
    name: string;
    run(): void;
    getStatus(): string;
}
class ApiTest implements ExecutableTest {
    name: string;
    private status: string = "SKIP";
    constructor(name: string) {
        this.name = name;
    }
    run(): void {
        console.log("[API] calling endpoint for " + this.name);
        this.status = "PASS";
    }
    getStatus(): string {
        return this.status;
    }
}
class UiTest implements ExecutableTest {
    name: string;
    private status: string = "SKIP";
    constructor(name: string) {
        this.name = name;
    }
    run(): void {
        console.log("[UI] driving browser for " + this.name);
        this.status = "FAIL";   // imagine a real failure here
    }
    getStatus(): string {
        return this.status;
    }
}
function runAll(tests: ExecutableTest[]): void {
    tests.forEach(function (t) {
        t.run();
        console.log(">>> " + t.name + ": " + t.getStatus());
    });
}
runAll([new ApiTest("create-user"), new UiTest("checkout-flow")]);
// -> [API] calling endpoint for create-user
// -> >>> create-user: PASS
// -> [UI] driving browser for checkout-flow
// -> >>> checkout-flow: FAIL
// Adding a MobileTest class later requires ZERO changes to
// runAll - it only knows the interface.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting to DECLARE the field.
//     class TestCase implements Excetable {
//         constructor(name: string) { this.name = name; } // ERROR
//     }
//     In TypeScript you must declare `name: string;` at class
//     level (or use a parameter property: constructor(public
//     name: string)).
//  MISTAKE 2: forgetting a required member.
//     class X implements Excetable { name: string; run() {...} }
//     // ERROR - getStatus() is missing. implements checks
//     // EVERY declared member.
//  MISTAKE 3: mismatching a method's return type.
//     getStatus(): string { return 200; }  // ERROR - number
//     // is not string.
//  MISTAKE 4: expecting this file to print something.
//     TestCase is only DECLARED - nothing is instantiated or
//     called, so running the teacher code prints NOTHING
//     (the examples above print).
//  MISTAKE 5: thinking implements copies code.
//     implements only CHECKs the class shape. The class must
//     write every method itself; nothing is inherited from the
//     interface (interfaces carry no implementation).
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Declare every class field explicitly (name: string;) -
//    strict mode requires it and it documents the shape.
//  * Program against the INTERFACE type (let t: Excetable =
//    new TestCase(...)) so implementations are swappable.
//  * Keep interface members minimal - a test contract needs
//    name/run/getStatus, not UI details.
//  * Use parameter properties (constructor(public name:
//    string)) to skip the field + assignment boilerplate.
//  * Name interfaces for what they CAN DO (Executable,
//    Runnable) and classes for WHAT they ARE (TestCase,
//    ApiTest).
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Java uses the exact same `implements` keyword.
//
//  | Concept        | TypeScript                 | Java                 |
//  |----------------|----------------------------|----------------------|
//  | Promise        | class TestCase implements Excetable | class TestCase implements Executable |
//  | Field          | name: string;              | private String name; |
//  | Missing member | compile error              | compile error        |
//  | Multiple       | implements A, B            | implements A, B      |
//  | Interface code | erased at runtime          | real .class type     |
//
//  Similarities: identical `implements` semantics - the class
//  must supply every member the interface declares, or the
//  compiler fails; both allow implementing several interfaces.
//  Differences: TypeScript is STRUCTURAL - TestCase would
//  satisfy Excetable even without the keyword, as long as its
//  shape matches. Java is NOMINAL - implements is mandatory.
//  TS class fields are public by default and untyped at
//  runtime (erased); Java fields are private by convention
//  with typed, runtime-present fields and getters.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does `implements` do?
//     A: It makes a class promise to provide every member an
//        interface declares. The compiler checks the class and
//        errors if anything is missing.
//  Q2 (Beginner): Does this file print anything when run?
//     A: No - TestCase is declared but never instantiated or
//        called. (The AI examples above do print.)
//  Q3 (Intermediate): Why must `name: string;` appear at class
//     level?
//     A: TypeScript needs the field DECLARED before the
//        constructor assigns this.name (or use
//        constructor(public name: string) as shorthand).
//  Q4 (Intermediate): Can one class implement two interfaces?
//     A: Yes - class BatchJob implements Named, Runnable - in
//        both TypeScript and Java.
//  Q5 (Senior SDET): Why combine interfaces with classes in
//     frameworks?
//     A: The interface is the PLUG POINT: runAll(tests:
//     ExecutableTest[]) accepts any class that implements it.
//     New test types (API, UI, mobile, database) plug in
//     without touching the runner - the framework grows by
//     ADDING implementations, never by editing core code.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Instantiate a TestCase and call run() + getStatus().
//    2. Add a getTestCaseName() method to TestCase returning
//       this.name.
//    3. Create a second class (RegressionTest) implementing
//       Excetable with a different run() message.
//  2 MEDIUM:
//    4. Add a `priority: number` member to a new FullTest
//       interface (like Example 3) and implement it with two
//       classes.
//    5. Write executeAndReport(executable: Excetable) and call
//       it with BOTH a TestCase and a SmokeTest.
//  1 HARD:
//    6. Build the Example 6 runner: ExecutableTest interface,
//       ApiTest + UiTest classes with private status fields,
//       runAll() over an array - then add a DatabaseTest class
//       and confirm runAll needs zero changes.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. `implements` means the class:
//     a) inherits code from the interface   b) promises to
//     provide every declared member   c) copies the interface
//                                                   -> b
//  2. Running the teacher code (TestCase only) prints:
//     a) [RUN] ...   b) PASS   c) nothing              -> c
//  3. The field `name: string;` at class level is:
//     a) optional   b) required in TypeScript
//     c) JavaScript syntax                            -> b
//  4. If getStatus() returned a number, TypeScript would:
//     a) still compile   b) error - string required
//     c) warn only                                     -> b
//  5. A class can implement:
//     a) one interface   b) several interfaces
//     c) interfaces only in Java                       -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test frameworks: TestCase classes implementing a test
//    interface are exactly how suites register with runners -
//    JUnit/TestNG annotations do the same job in Java.
//  * Playwright/Cypress custom fixtures and reporters: typed
//    classes implementing reporter/fixture interfaces plug
//    into the framework.
//  * Page objects: PageObject interfaces implemented by page
//    classes keep every page's API uniform for tests.
//  * API clients: HttpClient implementations (real vs mock)
//    both implement the same interface - tests swap them
//    freely.
//  * Enterprise suites: one ExecutableTest contract lets CI
//    run API, UI and database checks through one pipeline.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * implements = class promises to satisfy an interface;
//    compiler verifies every member exists with the right
//    type.
//  * Excetable contract: name: string, run(): void,
//    getStatus(): string.
//  * TestCase fulfils it with a declared field, a constructor
//    assignment, and two methods.
//  * TypeScript requires the field DECLARATION (name: string;)
//    before this.name = name (or use public parameter
//    properties).
//  * Teacher code prints NOTHING - no object is created.
//  * One class may implement several interfaces (A, B).
//  * Code against the INTERFACE type for polymorphism.
//  * Real use: runner plug points, page objects, mockable API
//    clients.
// =============================================================
