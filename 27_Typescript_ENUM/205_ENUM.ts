// =============================================================
//  TOPIC: TYPESCRIPT ENUM - NAMED CONSTANTS (205_ENUM)
//  An enum (enumeration) is a set of NAMED constants. Instead
//  of writing the string "PASS" in a hundred places (and
//  risking typos), you define TestStatus.Pass ONCE and reuse
//  the name everywhere.
//  Here TestStatus holds five test results: Pass, Fail, Skip,
//  Pending and Blocked - each bound to a string value.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

enum TestStatus{
    Pass = "PASS",
    Fail = "FAIL",
    Skip = "SKIP",
    Pending = "PENDING",
    Blocked = "BLOCKED"
}

console.log(TestStatus.Pass);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  enum TestStatus { ... }
//    - Declares an enum called TestStatus.
//    - Inside the braces are MEMBERS. Each member has a NAME
//      (left of =) and a VALUE (right of =).
//
//  Pass = "PASS"
//  Fail = "FAIL"
//  Skip = "SKIP"
//  Pending = "PENDING"
//  Blocked = "BLOCKED"
//    - Five members, each with a STRING value.
//    - When values are written explicitly like this it is a
//      STRING ENUM.
//    - Naming convention: the enum itself is PascalCase
//      (TestStatus); members are PascalCase too (Pass, Fail).
//
//  console.log(TestStatus.Pass);
//    - Reads the member like a property: TestStatus.Pass.
//    - Prints its VALUE:
//        -> PASS
//
//  Expected output:
//    PASS
//
//  WHY AN ENUM AND NOT PLAIN STRINGS?
//    - Plain strings: "pass", "Pass", "PASS" are three
//      different values that LOOK the same - typos are silent.
//    - Enum: TestStatus.Pass is ONE name checked by the
//      compiler. Type it wrong (TestStatus.Pas) and the code
//      does not compile.
//
//  INTERNAL BEHAVIOUR: a string enum compiles to a plain
//  JavaScript object: { Pass: "PASS", Fail: "FAIL", ... }.
//  TestStatus.Pass becomes TestStatus["Pass"] -> "PASS".
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  Think of a REMOTE CONTROL with labelled buttons. Instead of
//  remembering "button number 7 is volume up", you press the
//  button labelled VOL+.
//  TestStatus is the remote: Pass, Fail, Skip are the labelled
//  buttons. TestStatus.Pass presses the PASS button and gets
//  the value "PASS" - no need to remember or type the raw
//  string.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: USING the enum in conditions and logs
console.log(TestStatus.Fail);       // -> FAIL
console.log(TestStatus.Skip);       // -> SKIP
console.log(TestStatus.Blocked);    // -> BLOCKED
// Each member prints its own string value.

// Example 2: comparing a value against an enum member - the
// safe way to check test outcomes
function describeStatus(status: TestStatus): string {
    if (status === TestStatus.Pass) {
        return "Test passed - green in CI";
    } else if (status === TestStatus.Fail) {
        return "Test failed - needs investigation";
    } else {
        return "Test did not finish";
    }
}
console.log(describeStatus(TestStatus.Pass));
// -> Test passed - green in CI
// The parameter is TYPED as TestStatus, so calling
// describeStatus("PASS") with a raw string is a compile error
// - only enum members are allowed.

// Example 3: a NUMERIC enum - members get automatic numbers
// (0, 1, 2...) when no value is given
enum Priority {
    Low,      // 0
    Medium,   // 1
    High,     // 2
    Critical  // 3
}
console.log(Priority.High);      // -> 2
console.log(Priority[2]);        // -> "High"  (reverse lookup!)
// Numeric enums support reverse mapping: the number 2 maps
// back to the name "High".

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: storing the enum VALUE in test-result data and
// reading it back later
interface TestResult {
    testName: string;
    status: TestStatus;    // typed with the enum
    durationMs: number;
}
const results: TestResult[] = [
    { testName: "login_test", status: TestStatus.Pass, durationMs: 120 },
    { testName: "checkout_test", status: TestStatus.Fail, durationMs: 300 },
    { testName: "report_test", status: TestStatus.Skip, durationMs: 0 }
];
results.forEach(function (r) {
    console.log(r.testName + ": " + r.status + " (" + r.durationMs + "ms)");
});
// -> login_test: PASS (120ms)
// -> checkout_test: FAIL (300ms)
// -> report_test: SKIP (0ms)
// The enum keeps status values CONSISTENT across every result.

// Example 5: iterating over a STRING enum - collect all
// possible values
function allStatuses(): string[] {
    return Object.values(TestStatus);
}
console.log(allStatuses());
// -> [ 'PASS', 'FAIL', 'SKIP', 'PENDING', 'BLOCKED' ]
// Object.values() works because the enum is a plain object
// at runtime. (For numeric enums, use Object.values() with
// care - it returns numbers AND names.)

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a mini test REPORTER that maps every enum member
// to an emoji/colour - the pattern used in real HTML/JUnit
// style reports
function reportSymbol(status: TestStatus): string {
    switch (status) {
        case TestStatus.Pass:
            return "[PASS] (green)";
        case TestStatus.Fail:
            return "[FAIL] (red)";
        case TestStatus.Skip:
            return "[SKIP] (yellow)";
        case TestStatus.Pending:
            return "[PENDING] (grey)";
        case TestStatus.Blocked:
            return "[BLOCKED] (orange)";
    }
}
function printSummary(testResults: TestResult[]): void {
    testResults.forEach(function (r) {
        console.log(reportSymbol(r.status) + " " + r.testName);
    });
}
printSummary(results);
// -> [PASS] (green) login_test
// -> [FAIL] (red) checkout_test
// -> [SKIP] (yellow) report_test
// If a SIXTH status is added to the enum later, the compiler
// warns that reportSymbol does not handle it (with strict
// settings) - the enum keeps every switch complete.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: comparing the enum MEMBER with its raw VALUE.
//     if (status === "PASS")   // works by luck with strings
//     if (status === TestStatus.Pass)  // CORRECT
//     Always compare against the enum member, never the raw
//     string - that is the whole point of the enum.
//  MISTAKE 2: thinking string enums support REVERSE lookup.
//     TestStatus["PASS"] is undefined - only NUMERIC enums
//     map values back to names (Priority[2] -> "High").
//  MISTAKE 3: assuming enum members are lowercase strings.
//     TestStatus.pass does not exist. Members are exactly as
//     declared: Pass, Fail... TypeScript catches the typo at
//     compile time.
//  MISTAKE 4: mixing numeric and string members.
//     enum X { A = "a", B = 2 }  // allowed but confusing -
//     prefer ONE style per enum.
//  MISTAKE 5: expecting the member name to print.
//     console.log(TestStatus.Pass) prints "PASS" (the VALUE),
//     not the name "Pass".
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Use an enum whenever a value comes from a FIXED SET:
//    statuses, severities, environments, browsers, methods.
//  * Give every member an EXPLICIT string value - it survives
//    refactoring better than auto-numbered members and reads
//    clearly in logs and reports.
//  * Type function parameters and object fields with the enum
//    (status: TestStatus) - the compiler then rejects typos.
//  * Switch on the enum and let TypeScript's exhaustiveness
//    checking remind you when a new member is added.
//  * Convention: PascalCase enum name, PascalCase members
//    (TestStatus.Pass) - string values in SCREAMING_SNAKE
//    ("PASS") for log clarity.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Java has had enums forever; TypeScript added them too.
//
//  | Concept        | TypeScript        | Java                    |
//  |----------------|-------------------|-------------------------|
//  | Declare        | enum TestStatus { Pass = "PASS" } | enum TestStatus { PASS } |
//  | Read value     | TestStatus.Pass   | TestStatus.PASS         |
//  | String value   | Pass = "PASS"     | PASS("PASS") + constructor |
//  | Type checking  | yes (compile)     | yes (compile + runtime) |
//
//  Similarities: both are fixed sets of named constants; both
//  are type-safe (you cannot pass an arbitrary string); both
//  support switch statements cleanly.
//  Differences: Java enums are CLASSES - they can hold fields,
//  methods and constructors (PASS("PASS") with a private
//  constructor). TypeScript enums are simpler - plain objects
//  with name->value pairs, no methods (use a class or
//  namespace for that). Java enum constants are UPPERCASE by
//  convention (PASS); TS members are PascalCase (Pass).
//  TypeScript ALSO has const enums which compile to inline
//  values with zero runtime object; Java enums always exist at
//  runtime.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is an enum?
//     A: A set of named constants. TestStatus declares five
//        test outcome names, each bound to a value.
//  Q2 (Beginner): What does TestStatus.Pass print?
//     A: "PASS" - the VALUE bound to the Pass member.
//  Q3 (Intermediate): String enum vs numeric enum - what is
//     different?
//     A: String enums need explicit values and have no reverse
//        lookup. Numeric enums auto-number from 0 and support
//        reverse lookup (Priority[2] -> "High").
//  Q4 (Intermediate): Why is status: TestStatus better than
//     status: string?
//     A: Because only the five declared members are legal
//        values - "passd" or "Pass" become compile errors
//        instead of silent bugs.
//  Q5 (Senior SDET): Where do enums matter in test
//     frameworks?
//     A: Test statuses (PASS/FAIL/SKIP), severity levels,
//        environments, browsers and HTTP methods. Reports,
//        CI integrations and retry logic all switch on these
//        enums - one shared definition keeps the whole
//        framework consistent and typo-free.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's output (PASS), then run it.
//    2. Log TestStatus.Fail and TestStatus.Blocked.
//    3. Add a member Cancelled = "CANCELLED" to TestStatus and
//       log it.
//  2 MEDIUM:
//    4. Build a describeStatus() function returning a message
//       for all five members (extend Example 2).
//    5. Create a numeric enum (like Priority) and demonstrate
//       both forward (Priority.High) and reverse
//       (Priority[2]) lookups.
//  1 HARD:
//    6. Build a full TestResult reporting system: enum
//       TestStatus, interface TestResult, a reporter with a
//       switch for every member, and a summary printer that
//       counts PASS/FAIL/SKIP - then add a Pending result and
//       confirm the switch still handles it.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. TestStatus.Pass evaluates to:
//     a) "Pass"   b) "PASS"   c) 0                       -> b
//  2. This enum is called a ___ enum because members have
//     explicit string values:
//     a) numeric   b) string   c) const                  -> b
//  3. Typing TestStatus.Pas (typo) causes:
//     a) a runtime error   b) a compile error   c) nothing -> b
//  4. Reverse lookup (value -> name) works with:
//     a) string enums   b) numeric enums   c) both        -> b
//  5. The file prints:
//     a) PASS   b) Pass   c) five lines                  -> a
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test-result models: enum TestStatus keeps PASS/FAIL/SKIP
//    consistent across tests, reporters and CI.
//  * Reporters: switch on the enum to map statuses to colours,
//    icons or JUnit XML tags.
//  * Retry decisions: only Fail/Blocked statuses trigger a
//    retry - the enum makes the rule explicit.
//  * Dashboards: counting members (Object.values) feeds
//    pass-rate calculations.
//  * Frameworks: Playwright/Cypress custom reporters and
//    result processors all model outcomes as enums.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Enum = a set of named constants (TestStatus.Pass).
//  * String enum: every member has an explicit string value
//    ("PASS", "FAIL"...).
//  * Read a member like a property: TestStatus.Pass -> "PASS".
//  * Typed parameters (status: TestStatus) reject typos at
//    compile time.
//  * Numeric enums auto-number (0, 1, 2...) and support
//    reverse lookup; string enums do not.
//  * File output: PASS.
//  * Real use: statuses, severities, environments, browsers,
//    HTTP methods in test frameworks.
// =============================================================
