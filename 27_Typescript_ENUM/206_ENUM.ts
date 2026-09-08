// =============================================================
//  TOPIC: TYPESCRIPT ENUM - SEVERITY LEVELS (206_ENUM)
//  Another string enum - this time for BUG SEVERITY, the
//  classification QA engineers assign to every defect.
//  SeverityLevels holds five levels: LOW, MEDIUM, HIGH,
//  CRITICAL and BLOCKING - the values a bug tracker uses.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

enum SeverityLevels {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high",
    CRITICAL = "critical",
    BLOCKING = "blocking"
}

console.log(SeverityLevels.LOW);


// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  enum SeverityLevels { ... }
//    - Declares an enum of five bug-severity levels.
//
//  LOW = "low"
//  MEDIUM = "medium"
//  HIGH = "high"
//  CRITICAL = "critical"
//  BLOCKING = "blocking"
//    - Five members. The NAMES are UPPERCASE here (LOW,
//      MEDIUM...) - the teacher's style. The VALUES are
//      lowercase strings ("low", "medium"...) - the exact
//      strings a bug tracker or API expects.
//    - Notice the name/value case difference is FINE: the name
//      is for TypeScript code, the value is for the outside
//      world (JSON, databases, reports).
//
//  console.log(SeverityLevels.LOW);
//    - Reads the LOW member -> prints its value:
//        -> low
//
//  Expected output:
//    low
//
//  WHY SEVERITY AS AN ENUM?
//    - Bug severity is a FIXED set: a bug cannot be
//      "extremely bad" or "very bad" - only the five levels.
//    - Typing a field as SeverityLevels prevents invalid
//      values like "severe" or "blocker".
//    - The lowercase VALUE ("critical") is exactly what gets
//      sent to Jira/API; the UPPERCASE NAME is what the code
//      reads.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A DOCTOR'S TRIAGE at a hospital: every patient is labelled
//  green (fine), yellow (needs watch), red (serious) or
//  black (critical). There are no other labels - the system
//  works because everyone uses the SAME few labels.
//  SeverityLevels is the triage labels of a bug tracker: every
//  bug gets exactly one of low/medium/high/critical/blocking -
//  never a made-up word.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: reading the other severity members
console.log(SeverityLevels.MEDIUM);     // -> medium
console.log(SeverityLevels.HIGH);       // -> high
console.log(SeverityLevels.CRITICAL);   // -> critical
console.log(SeverityLevels.BLOCKING);   // -> blocking

// Example 2: a Bug interface using the enum - every bug has
// one of the five valid severities
interface Bug {
    id: number;
    title: string;
    severity: SeverityLevels;
}
const bug1: Bug = {
    id: 101,
    title: "Login button not visible on mobile",
    severity: SeverityLevels.HIGH
};
const bug2: Bug = {
    id: 102,
    title: "App crashes on checkout",
    severity: SeverityLevels.BLOCKING
};
console.log(bug1.id + " -> " + bug1.severity);
// -> 101 -> high
console.log(bug2.id + " -> " + bug2.severity);
// -> 102 -> blocking
// const bad: Bug = { id: 103, title: "x",
//     severity: "very bad" };  // ERROR - not an enum member

// Example 3: a function that decides bug PRIORITY from the
// severity enum
function getPriority(severity: SeverityLevels): string {
    switch (severity) {
        case SeverityLevels.BLOCKING:
        case SeverityLevels.CRITICAL:
            return "P1 - fix immediately";
        case SeverityLevels.HIGH:
            return "P2 - fix this sprint";
        case SeverityLevels.MEDIUM:
            return "P3 - fix next sprint";
        case SeverityLevels.LOW:
            return "P4 - fix when time allows";
    }
}
console.log(getPriority(SeverityLevels.CRITICAL));
// -> P1 - fix immediately
console.log(getPriority(SeverityLevels.LOW));
// -> P4 - fix when time allows

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: severity from an EXTERNAL source - an API often
// returns the lowercase value, so map it back to the enum
function parseSeverity(rawValue: string): SeverityLevels {
    switch (rawValue) {
        case "low":
            return SeverityLevels.LOW;
        case "medium":
            return SeverityLevels.MEDIUM;
        case "high":
            return SeverityLevels.HIGH;
        case "critical":
            return SeverityLevels.CRITICAL;
        case "blocking":
            return SeverityLevels.BLOCKING;
        default:
            return SeverityLevels.LOW;   // safe fallback
    }
}
const fromApi = parseSeverity("blocking");
console.log(fromApi);                    // -> blocking
console.log(fromApi === SeverityLevels.BLOCKING);
// -> true  (now it is a real enum member, comparable safely)

// Example 5: severity as an ARRAY FILTER - find every serious
// bug in a list
const bugList: Bug[] = [
    bug1,
    bug2,
    { id: 103, title: "Typo on homepage", severity: SeverityLevels.LOW }
];
const seriousBugs = bugList.filter(function (b) {
    return (
        b.severity === SeverityLevels.HIGH ||
        b.severity === SeverityLevels.CRITICAL ||
        b.severity === SeverityLevels.BLOCKING
    );
});
seriousBugs.forEach(function (b) {
    console.log("SERIOUS: " + b.id + " " + b.title);
});
// -> SERIOUS: 101 Login button not visible on mobile
// -> SERIOUS: 102 App crashes on checkout

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a SEVERITY MATRIX for release decisions - the
// kind of logic a Senior SDET encodes in a quality gate
function canRelease(bugs: Bug[]): boolean {
    let blockers = 0;
    bugs.forEach(function (b) {
        if (
            b.severity === SeverityLevels.BLOCKING ||
            b.severity === SeverityLevels.CRITICAL
        ) {
            blockers = blockers + 1;
        }
    });
    return blockers === 0;
}
console.log("Release allowed? " + canRelease(bugList));
// -> Release allowed? false   (bug2 is BLOCKING)
const fixedList = bugList.map(function (b) {
    return b.id === 102 ? { ...b, severity: SeverityLevels.MEDIUM } : b;
});
console.log("After fix, release allowed? " + canRelease(fixedList));
// -> After fix, release allowed? true
// The quality gate is explicit: only the enum values decide.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: mixing up NAME and VALUE.
//     The name is LOW, the value is "low". Logs and APIs see
//     the VALUE ("low"); code uses the NAME (SeverityLevels.
//     LOW). Do not write console.log(SeverityLevels.LOW) and
//     expect "LOW".
//  MISTAKE 2: comparing against the raw lowercase string.
//     if (bug.severity === "blocking") compiles in plain TS
//     only if severity is typed loosely. With severity:
//     SeverityLevels the comparison is a compile error -
//     compare with SeverityLevels.BLOCKING instead.
//  MISTAKE 3: inventing new severity strings.
//     bug.severity = "blocker" fails (or silently stores a
//     wrong value) - the enum fixes the allowed set.
//  MISTAKE 4: parsing API data without mapping it back.
//     API JSON has "blocking" (a string). Assigning it
//     directly to a SeverityLevels field fails - map it with
//     parseSeverity() first.
//  MISTAKE 5: forgetting the value is what gets STORED.
//     If the tracker stores lowercase, keep the enum values
//     lowercase - changing them later silently rewrites every
//     stored bug.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Model bug severity, status, priority and environment as
//    enums - they are fixed sets.
//  * Match the enum VALUE to whatever the external system uses
//    (Jira/API lowercase strings) and the NAME to readable
//    code (SeverityLevels.CRITICAL).
//  * Type every bug field with the enum (severity:
//    SeverityLevels) so invalid values fail to compile.
//  * Write a parser for external data (parseSeverity) so API
//    strings become real enum members.
//  * Keep release gates and filters switching on the enum -
//    adding a level later is then a one-line enum change plus
//    compiler-guided updates.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept          | TypeScript              | Java            |
//  |------------------|-------------------------|-----------------|
//  | Declare          | enum SeverityLevels { LOW = "low" } | enum Severity { LOW } |
//  | With extra data  | (not built in)          | LOW("low", 1) + constructor |
//  | Read             | SeverityLevels.LOW      | Severity.LOW    |
//  | Value            | "low"                   | name() = "LOW"  |
//
//  Similarities: fixed named constants; type-safe switches;
//  compile-time checking.
//  Differences: Java enums are full classes - LOW can carry a
//  display value, an id and methods via a constructor;
//  TypeScript enums are name->value pairs only. Java's
//  Severity.LOW.name() returns "LOW" and its value comes from
//  a custom field; TS returns the raw value directly. In Java
//  you typically wrap enums with helper methods (isBlocker()),
//  while in TS you write standalone functions or switch.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does SeverityLevels.LOW print?
//     A: "low" - the lowercase VALUE bound to the member.
//  Q2 (Beginner): How many valid severities exist per this
//     enum?
//     A: Five - low, medium, high, critical, blocking.
//  Q3 (Intermediate): Why are the names UPPERCASE but values
//     lowercase?
//     A: Names are code style (readable constants); values are
//        whatever the external system stores. The two do not
//        need to match.
//  Q4 (Intermediate): How do you turn an API string "critical"
//     into the enum?
//     A: With a mapping function (parseSeverity) that returns
//        SeverityLevels.CRITICAL - never by assigning the raw
//        string to an enum-typed field.
//  Q5 (Senior SDET): How do enums support release quality
//     gates?
//     A: canRelease() counts BLOCKING/CRITICAL bugs from
//     enum-typed data - the gate is compile-time-safe, the
//     allowed severities are explicit, and adding a level
//     updates every switch through compiler errors. Exactly
//     how CI quality gates are built in real pipelines.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's output (low), then run it.
//    2. Log all five severity values in one line.
//    3. Add a member URGENT = "urgent" between HIGH and
//       CRITICAL and log it.
//  2 MEDIUM:
//    4. Extend getPriority() to handle a newly added
//       SeverityLevels.URGENT member.
//    5. Build a severityCounts(bugs: Bug[]) helper returning
//       how many bugs exist per severity.
//  1 HARD:
//    6. Build the full quality-gate system: enum, Bug
//       interface, parseSeverity() for API data, a
//       canRelease() gate, and a report() that prints each bug
//       with its severity - then simulate fixing a blocker and
//       re-check the gate.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. SeverityLevels.LOW evaluates to:
//     a) "LOW"   b) "low"   c) 0                       -> b
//  2. The values of this enum are intended to match:
//     a) TypeScript names   b) external systems (bug trackers,
//     APIs)   c) numbers                                -> b
//  3. A bug typed severity: SeverityLevels can hold:
//     a) any string   b) only the five members   c) numbers -> b
//  4. "critical" returned by an API should be handled by:
//     a) assigning it directly   b) parseSeverity() mapping
//     c) ignoring it                                      -> b
//  5. The file prints:
//     a) LOW   b) low   c) five lines                    -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Bug-report automation: creating Jira/API bugs with typed
//    severity - invalid levels rejected at compile time.
//  * Quality gates in CI: release blocked when any
//    BLOCKING/CRITICAL bug is open (Example 6).
//  * Test-result severity: flaky vs failing tests tagged with
//    severity enums drive retry and triage logic.
//  * Dashboards: severity filters (show only HIGH+) reuse the
//    enum for consistent labels.
//  * API contracts: severity values sent to backends match the
//    enum exactly - no drift between QA and dev.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * SeverityLevels = five bug severities: LOW..BLOCKING.
//  * Names UPPERCASE (LOW), values lowercase ("low") - names
//    are for code, values for external systems.
//  * SeverityLevels.LOW -> "low".
//  * Type bug fields with the enum; invalid strings fail to
//    compile.
//  * Parse external strings back with a mapping function.
//  * File output: low.
//  * Real use: bug automation, CI quality gates, severity
//    filters and dashboards.
// =============================================================
