// =============================================================
//  TOPIC: READONLY PROPERTIES IN INTERFACES (198)
//  readonly = the property can be SET once (when the object is
//  created) but can NEVER be changed afterwards. It is a
//  compile-time rule: writing to it later is a TypeScript
//  ERROR, so the mistake is caught before the code runs.
//  Here Point has readonly x and readonly y - a perfect model
//  for a coordinate that must stay fixed.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

// Readonly


interface Point{
    readonly x:number;
    readonly y:number;
}

const point: Point = {
    x:10,
    y:20
};

// point.x = 5; // con't modify

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  interface Point { readonly x: number; readonly y: number; }
//    - An interface with TWO properties, both marked
//      `readonly`.
//    - Meaning: an object typed as Point is allowed to GIVE x
//      and y values once - at creation - and never rewrite
//      them.
//
//  const point: Point = { x: 10, y: 20 };
//    - Creates the Point object and sets x = 10, y = 20.
//      This first assignment is ALLOWED (readonly only blocks
//      RE-assignment, not the initial value).
//
//  // point.x = 5; // con't modify
//    - A commented-out attempt to change x to 5. The teacher
//      left it as a note ("con't" = "can't").
//    - If uncommented, TypeScript raises:
//        error TS2540: Cannot assign to 'x' because it is a
//        read-only property.
//    - Notice: the error appears at COMPILE time. The program
//      would run fine if you forced it, but the compiler
//      protects you from the bug.
//
//  Expected output: NONE - this file only declares a shape and
//  creates one object. There is no console.log.
//
//  READONLY vs CONST:
//    - const protects the VARIABLE (point cannot point to a
//      different object).
//    - readonly protects the PROPERTY (point.x cannot be
//      changed once set).
//    - Both are used here: the object reference is const, and
//      its inner properties are readonly.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  Imagine a BIRTH CERTIFICATE. The date of birth is written
//  ONCE and can never be rewritten - you are not allowed to
//  erase it and put a different date.
//  readonly is that rule: "write this once, then leave it
//  alone". It protects important values from accidental
//  changes later in the code.
//  x and y are written when the object is born ({ x:10, y:20
//  }) and after that they are locked.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: a Student with a readonly roll number
interface Student {
    readonly rollNo: number;
    name: string;
}
const student: Student = { rollNo: 101, name: "Madhu" };
student.name = "Madhu K";      // OK - name is writable
// student.rollNo = 102;       // ERROR - readonly

// Example 2: readonly in an object created from a function -
// the factory sets the value once
interface Ticket {
    readonly ticketId: string;
    seat: string;
}
function bookTicket(seat: string): Ticket {
    return { ticketId: "T-" + Date.now(), seat: seat };
}
const t1 = bookTicket("A1");
console.log(t1.ticketId);   // -> T-<current timestamp>
// t1.ticketId = "T-999";   // ERROR - readonly

// Example 3: readonly ARRAYS with ReadonlyArray / readonly
// modifier - the list itself cannot be changed
interface Reading {
    readonly samples: number[];
}
const reading: Reading = { samples: [1, 2, 3] };
console.log(reading.samples.length);   // -> 3
// reading.samples.push(4);            // ERROR: readonly array
//                                       // has no push
// (readonly on an array property makes the ARRAY read-only
//  too - the whole list is locked.)

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: readonly in an SDET config - the environment name
// is locked once loaded
interface EnvConfig {
    readonly envName: "dev" | "staging" | "prod";
    baseURL: string;
    retries: number;
}
const staging: EnvConfig = {
    envName: "staging",
    baseURL: "https://staging.app.com",
    retries: 2
};
staging.retries = 3;            // OK
// staging.envName = "prod";    // ERROR - readonly union
console.log(staging.envName);   // -> staging

// Example 5: a whole class property marked readonly - the
// object id is fixed for its lifetime
class Report {
    readonly id: string;
    title: string;
    constructor(id: string, title: string) {
        this.id = id;
        this.title = title;
    }
}
const report = new Report("R-001", "Smoke Suite");
report.title = "Full Suite";    // OK
// report.id = "R-002";         // ERROR - readonly
console.log(report.id);         // -> R-001

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a FULLY readonly test-result object - immutable
// by design, so assertions can never corrupt the data they
// are checking
interface TestResult {
    readonly testName: string;
    readonly status: "PASS" | "FAIL" | "SKIP";
    readonly durationMs: number;
    readonly failureMessage?: string;
}
function createResult(
    testName: string,
    status: "PASS" | "FAIL" | "SKIP",
    durationMs: number
): TestResult {
    return { testName: testName, status: status, durationMs: durationMs };
}
const result1 = createResult("login_test", "PASS", 120);
const result2 = createResult("checkout_test", "FAIL", 300, /* failure */ );
// note: result2 above has no failureMessage - optional, fine.
const results: TestResult[] = [result1, result2];
results.forEach(function (r) {
    console.log(r.testName + " -> " + r.status + " (" + r.durationMs + "ms)");
});
// -> login_test -> PASS (120ms)
// -> checkout_test -> FAIL (300ms)
// Even a buggy later line cannot flip result1.status to
// "FAIL" - readonly makes the report trustworthy.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking readonly prevents the FIRST assignment.
//     const p: Point = { x: 10, y: 20 };  // initial value IS
//     allowed. readonly only forbids RE-assignment later.
//  MISTAKE 2: confusing readonly with const.
//     const locks the variable name; readonly locks the
//     property. const point = {x:1}; point = other  -> error.
//     readonly x means point.x = 2 -> error. Both can be used
//     together (as in this file).
//  MISTAKE 3: assuming readonly is a runtime guard.
//     It is COMPILE-time only. The compiled JavaScript has no
//     lock - a determined runtime write would succeed. The
//     compiler simply stops you from writing the bug.
//  MISTAKE 4: using readonly on an array property and then
//     calling push/splice.
//     readonly samples: number[] makes the whole ARRAY
//     read-only (no push/pop/splice). If you need a readonly
//     REFERENCE but a mutable list, type it as samples:
//     number[] on the object WITHOUT readonly, or use
//     ReadonlyArray<number> explicitly to signal intent.
//  MISTAKE 5: forgetting readonly also applies inside classes.
//     readonly works on class properties too (Example 5) -
//     useful for ids and createdAt values.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Mark as readonly anything that must never change after
//    creation: ids, createdAt, coordinates, env names.
//  * Combine const (variable) + readonly (properties) for
//    truly immutable objects.
//  * Use readonly unions (envName: "dev" | "prod") to lock
//    valid values AND prevent reassignment.
//  * Prefer readonly in interfaces for DATA that travels
//    across a framework (results, configs) - receivers can
//    trust it was not mutated on the way.
//  * Remember it is a compile-time aid - pair it with clear
//    naming, not with runtime deep-freeze logic.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept        | TypeScript          | Java                 |
//  |----------------|---------------------|----------------------|
//  | Lock property  | readonly x: number  | final int x;         |
//  | Lock variable  | const x             | final X x            |
//  | Set once       | in the literal/factory| in constructor/init |
//  | Array locked   | readonly arr: T[]   | List.of(...)         |
//
//  Similarities: both `readonly` (TS) and `final` (Java) stop
//  RE-assignment after the value is set once; both are checked
//  by the compiler; both apply to properties/fields.
//  Differences: Java requires final fields to be assigned in
//  the constructor (or initializer); TS readonly can be set in
//  an object literal directly. Java's final also applies to
//  local variables, method parameters and classes/methods
//  (no override/extension); TS readonly only guards
//  properties. Java is a compile-time + runtime type; TS
//  readonly is erased at runtime.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does readonly do in an interface?
//     A: It marks a property that can be given a value only
//        when the object is created. Any later assignment is a
//        compile-time error.
//  Q2 (Beginner): Does running this file print anything?
//     A: No - it declares an interface, creates one point
//        object, and shows a commented-out invalid write.
//  Q3 (Intermediate): readonly vs const - what is the
//     difference?
//     A: const protects the VARIABLE binding (cannot point to
//        a new object). readonly protects a PROPERTY (cannot
//        be reassigned after creation). An object can be const
//        while its inner properties are writable, or readonly
//        while its variable is let - they guard different
//        things.
//  Q4 (Intermediate): Is readonly enforced at runtime?
//     A: No. It is a compile-time-only rule. The compiled JS
//        contains no lock.
//  Q5 (Senior SDET): Where do readonly properties help an
//     automation framework?
//     A: Test RESULTS and CONFIGS. A readonly TestResult
//        object cannot be accidentally mutated by an assertion
//        helper, keeping reports truthful. A readonly
//        envName/createdAt in a config prevents a test from
//        silently switching environments mid-run. Immutable
//        data = predictable suites.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Add a readonly property `createdAt: string` to a new
//       interface and confirm assignment after creation fails.
//    2. Create a Point with x: 5, y: 7 and try to change y in
//       a comment - predict the exact TS error code.
//    3. Write a class Car with a readonly vin string set in
//       the constructor.
//  2 MEDIUM:
//    4. Build an EnvConfig (Example 4) with envName readonly,
//       then write a switch that logs the baseURL per env.
//    5. Create a TestResult array like Example 6 with three
//       results, and add a helper that counts PASS/FAIL by
//       reading (not writing) the readonly fields.
//  1 HARD:
//    6. Build a mini test-runner: readonly TestCase { id,
//       name, readonly expected: string } plus a runner that
//       maps each case to an immutable TestResult and prints a
//       summary - prove the results cannot be mutated after
//       the run.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. readonly means the property:
//     a) can never be set   b) is set once at creation and
//     locked after   c) is private                    -> b
//  2. Uncommenting point.x = 5 gives:
//     a) a runtime crash   b) TS2540 compile error
//     c) nothing                                     -> b
//  3. readonly is enforced:
//     a) at compile time only   b) at runtime only
//     c) both                                        -> a
//  4. const point protects:
//     a) point.x   b) the point variable binding
//     c) both                                        -> b
//  5. Running this file prints:
//     a) 10   b) 20   c) nothing                     -> c
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test results: readonly status/duration means reporters
//    and assertions can never corrupt the executed outcome.
//  * Config objects: readonly envName prevents a test from
//    switching environment mid-suite.
//  * API fixtures: readonly id + createdAt keeps recorded
//    network fixtures stable for replay.
//  * Page objects: readonly url/selectors document that the
//    page structure is fixed for the object's lifetime.
//  * Team safety: immutable data structures eliminate a whole
//    class of "who changed my object?" debugging sessions.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * readonly = write the property ONCE (at creation), never
//    again.
//  * Syntax: readonly x: number; inside an interface or class.
//  * Initial assignment { x: 10, y: 20 } is ALLOWED - only
//    later writes fail.
//  * Error: TS2540 Cannot assign to 'x' because it is a
//    read-only property (compile-time only).
//  * const guards the VARIABLE; readonly guards the PROPERTY.
//  * readonly on an array property locks the whole array
//    (no push/splice).
//  * No runtime effect - types are erased.
//  * This file prints nothing.
//  * Real use: test results, configs, fixtures, page objects -
//    immutable data = trustworthy frameworks.
// =============================================================
