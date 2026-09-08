// =============================================================
//  TOPIC: STATIC FIELDS vs INSTANCE FIELDS (165_Static.js)
//  static fields (totalTests, passCount) belong to the
//  CLASS - one shared copy for ALL objects.
//  instance fields (name) belong to EACH OBJECT - every
//  object has its own copy.
//  This TestRunner counts tests and passes across all
//  objects - the classic SDET report pattern.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class TestRunner{
        static totalTests = 0;
        static passCount = 0;
        constructor(name, passed){
            this.name = name;
            TestRunner.totalTests++;
            if(passed){
                TestRunner.passCount++;
            }
        }
}
let t1 = new TestRunner("loginTest", true);
let t2 = new TestRunner("signTest", false);
let t3 = new TestRunner("dashboardTest", true);
let t4 = new TestRunner("supportTest", true);
console.log(TestRunner.totalTests);
console.log(TestRunner.passCount);
console.log(t1.name);
console.log(t2.name);
console.log(t3.name);
console.log(t4.name);
// name - non static
// totalTests - static

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  static totalTests = 0;
//  static passCount = 0;
//    - STATIC fields: they live ON THE CLASS, not on
//      objects. There is exactly ONE totalTests and ONE
//      passCount shared by every TestRunner object.
//    - Access them via the class name: TestRunner.totalTests.
//
//  constructor(name, passed) {
//      this.name = name;
//      TestRunner.totalTests++;
//      if (passed) {
//          TestRunner.passCount++;
//      }
//  }
//    - Every new object:
//        - stores its own `name` (instance field),
//        - INCREMENTS the shared TestRunner.totalTests,
//        - increments passCount only when passed is true.
//
//  let t1 = new TestRunner("loginTest", true);
//  ... t4 = new TestRunner("supportTest", true);
//    - Four objects. After all four:
//        totalTests = 4
//        passCount  = 3  (t2 "signTest" failed)
//
//  console.log(TestRunner.totalTests);  -> 4
//  console.log(TestRunner.passCount);   -> 3
//  console.log(t1.name);  -> loginTest
//  console.log(t2.name);  -> signTest
//  console.log(t3.name);  -> dashboardTest
//  console.log(t4.name);  -> supportTest
//
//  // name - non static
//  // totalTests - static
//    - The teacher's summary comment - correct and preserved.
//
//  Expected output:
//    4
//    3
//    loginTest
//    signTest
//    dashboardTest
//    supportTest
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  static is like the CLASS' WHITEBOARD, shared by everyone
//  in the classroom. Instance fields are like each student's
//  NOTEBOOK - private to that student.
//  Every time a new TestRunner object is created, the class
//  writes one more tick on the whiteboard (totalTests).
//  Every pass adds another tick (passCount). All objects
//  see the SAME whiteboard.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: static counter - how many objects were made
class Counter {
    static count = 0;
    constructor() {
        Counter.count++;
    }
}
new Counter();
new Counter();
new Counter();
console.log(Counter.count);   // -> 3

// Example 2: static field vs instance field side by side
class Student {
    static school = "PW";
    constructor(name) {
        this.name = name;     // instance - own copy
    }
}
const s1 = new Student("amit");
const s2 = new Student("sumu");
console.log(Student.school);  // -> PW (shared, via class)
console.log(s1.name);         // -> amit (own)
console.log(s2.name);         // -> sumu (own)

// Example 3: every object sees the SAME static value
class Config {
    static env = "staging";
}
const c1 = new Config();
const c2 = new Config();
console.log(c1.constructor.env);   // -> staging
console.log(c2.constructor.env);   // -> staging

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: static counter used for unique IDs
class TestCaseID {
    static nextId = 100;
    constructor(name) {
        this.id = TestCaseID.nextId;
        TestCaseID.nextId++;
        this.name = name;
    }
}
const tc1 = new TestCaseID("Login");
const tc2 = new TestCaseID("Signup");
console.log(tc1.id + " " + tc1.name);   // -> 100 Login
console.log(tc2.id + " " + tc2.name);   // -> 101 Signup

// Example 5: static pass/fail summary across objects
class Suite {
    static total = 0;
    static passed = 0;
    constructor(name, ok) {
        Suite.total++;
        this.name = name;
        if (ok) Suite.passed++;
    }
    static summary() {
        return Suite.passed + "/" + Suite.total + " passed";
    }
}
new Suite("A", true);
new Suite("B", false);
new Suite("C", true);
console.log(Suite.summary());
// -> 2/3 passed

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a mini test RUNNER that reports like a real
// framework (the same shape as TestNG/Playwright summaries)
class MiniRunner {
    static total = 0;
    static passed = 0;
    static failed = 0;
    constructor(name, passed) {
        this.name = name;
        MiniRunner.total++;
        if (passed) {
            MiniRunner.passed++;
        } else {
            MiniRunner.failed++;
        }
    }
    static report() {
        console.log("TOTAL: " + MiniRunner.total);
        console.log("PASS : " + MiniRunner.passed);
        console.log("FAIL : " + MiniRunner.failed);
        console.log("RATE : " + (MiniRunner.passed / MiniRunner.total * 100) + "%");
    }
}
new MiniRunner("login", true);
new MiniRunner("cart", false);
new MiniRunner("checkout", true);
MiniRunner.report();
// -> TOTAL: 3
// -> PASS : 2
// -> FAIL : 1
// -> RATE : 66.66666666666666%

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: accessing a static field through an object.
//     Wrong:  t1.totalTests;   // undefined
//     Right:  TestRunner.totalTests;
//  MISTAKE 2: accessing an instance field through the class.
//     Wrong:  TestRunner.name;   // undefined
//     Right:  t1.name;
//  MISTAKE 3: forgetting the static keyword.
//     Without static, totalTests becomes an instance field -
//     every object starts at 0 and the count is wrong.
//  MISTAKE 4: using `this.totalTests` inside the
//     constructor.
//     this.totalTests refers to the OBJECT - use
//     TestRunner.totalTests (the class) for statics.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Use static for data shared by all objects: counters,
//    config, constants.
//  * Use instance fields for per-object data: names, ids.
//  * Access statics via the CLASS name (TestRunner.x).
//  * Static methods (report/summary) keep class-level logic
//    together.
//  * In Playwright/TestNG the runner already counts - but
//    the pattern is the same for custom utilities.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  | Concept        | JavaScript            | Java                    |
//  |----------------|-----------------------|-------------------------|
//  | Static field   | static totalTests = 0 | static int totalTests   |
//  | Instance field | this.name             | private String name;    |
//  | Access static  | TestRunner.totalTests | TestRunner.totalTests   |
//  | Static method  | static summary() {}   | static String summary() |
//  | Per-object     | this.name = name      | this.name = name;       |
//
//  Similarities: static = class-level in both; same
//  TestRunner.x access syntax; same constructor increments.
//  Differences: Java static fields default to 0/null
//  automatically; JS needs explicit `= 0`. Java declares
//  types; JS is dynamic.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is a static field?
//     A: A field that belongs to the class itself - one
//        shared copy, not per object.
//  Q2 (Beginner): How do you read totalTests?
//     A: Via the class: TestRunner.totalTests.
//  Q3 (Intermediate): Why is t1.totalTests undefined?
//     A: totalTests is static (on the class); t1 has only
//        instance fields like name.
//  Q4 (Intermediate): When should you use static?
//     A: For shared state (counters, config, constants) that
//        must be the same for every object.
//  Q5 (Senior SDET): How is static used in test frameworks?
//     A: TestNG/Playwright keep run totals (passed, failed,
//        skipped) as class-level counters - exactly this
//        TestRunner pattern powers suite reports.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Add a static total = 0 to a class and increment it
//       in the constructor; build 5 objects and print it.
//    2. Print TestRunner.totalTests after creating 2 more
//       objects.
//    3. Create a class with a static appName and print it
//       via the class name.
//  2 MEDIUM:
//    4. Extend TestRunner with a static skipped counter.
//    5. Build a class that assigns sequential static ids.
//  1 HARD:
//    6. Build a full MiniRunner-style runner: track total,
//       passed, failed, and a static passRate() method;
//       simulate 5 tests and print the report.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. totalTests after 4 objects is: a) 4  b) 3  c) 0   -> a
//  2. passCount after 4 objects is: a) 4  b) 3  c) 2    -> b
//  3. Static fields are accessed via: a) the object
//     b) the class name  c) this                        -> b
//  4. t2.name is: a) loginTest  b) signTest  c) undefined
//                                                        -> b
//  5. t1.totalTests is: a) 4  b) undefined  c) 0        -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test runners: total/passed/failed counters (TestNG,
//    JUnit, Playwright all report these).
//  * Config: static env/config shared by all tests.
//  * Unique IDs: static counters generate test IDs.
//  * Reporting: static summary() methods produce suite
//    reports without touching individual tests.
//  * CI dashboards: the same counters feed pass-rate
//    graphs.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * static = one copy on the CLASS; instance = one per
//    object.
//  * Read statics via ClassName.field (TestRunner.totalTests).
//  * Read instance fields via object.field (t1.name).
//  * Constructor increments shared counters - all objects
//    see the same totals.
//  * This file: 4 tests, 3 passed.
//  * Real use: suite counters, config, unique IDs, reports.
// =============================================================
