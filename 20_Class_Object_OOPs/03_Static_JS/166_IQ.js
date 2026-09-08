// =============================================================
//  TOPIC: STATIC METHODS + INTERVIEW QUESTION (166_IQ.js)
//  This is the teacher's IQ (interview question) file:
//    1. A module-level variable `a` (visible to the class).
//    2. A TestRunner with static counters.
//    3. An instance method pramod_fn() (non-static).
//    4. A static method summary() - called via the class.
//  Running 4 tests and printing the summary is the classic
//  "what is the output?" interview question.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

let a = 10;
class TestRunner {
    static totalTests = 0;
    static passCount = 0;
    constructor(name, passed) {
        this.name = name;
        TestRunner.totalTests++; // 1
        if (passed) {
            TestRunner.passCount++;  //1
        }
        console.log(a);
    }
    // non static fn
    pramod_fn() {
        return this.name;
    }
    static summary() {
        return TestRunner.passCount + "/" + TestRunner.totalTests + " passed";
    }
}
new TestRunner("Login", true);
new TestRunner("Signup", false);
new TestRunner("Cart", true);
new TestRunner("Checkout", true);
console.log(TestRunner.summary());
// console.log(TestRunner.pramod_fn());

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  let a = 10;
//    - A MODULE-LEVEL (top-level) variable.
//    - Classes can see variables declared OUTSIDE them - the
//      constructor logs it every time an object is made.
//
//  class TestRunner { ... }
//    - static totalTests = 0;  (shared counter)
//    - static passCount = 0;   (shared counter)
//
//  constructor(name, passed) {
//      this.name = name;
//      TestRunner.totalTests++;      // runs every new
//      if (passed) {
//          TestRunner.passCount++;   // only when passed
//      }
//      console.log(a);               // prints 10 each time
//  }
//    - Every object: increments totalTests, maybe passCount,
//      and prints the module-level `a` -> 10.
//
//  pramod_fn() { return this.name; }
//    - NON-STATIC (instance) method: belongs to objects.
//    - If called on an object (t.pramod_fn()) it returns that
//      object's name. It CANNOT be called on the class:
//      TestRunner.pramod_fn() -> TypeError: pramod_fn is not
//      a function (it is not static).
//
//  static summary() {
//      return TestRunner.passCount + "/" +
//             TestRunner.totalTests + " passed";
//  }
//    - STATIC method: belongs to the class.
//    - Reads the shared counters and builds a string.
//
//  new TestRunner("Login", true);      // total=1 pass=1
//  new TestRunner("Signup", false);    // total=2 pass=1
//  new TestRunner("Cart", true);       // total=3 pass=2
//  new TestRunner("Checkout", true);   // total=4 pass=3
//    - Four objects. The constructor prints `a` (10) four
//      times.
//
//  console.log(TestRunner.summary());
//    - Calls the static method: "3/4 passed".
//
//  // console.log(TestRunner.pramod_fn());
//    - COMMENTED OUT. If uncommented it would throw:
//      TypeError: TestRunner.pramod_fn is not a function -
//      because pramod_fn is an INSTANCE method, not static.
//
//  Expected output:
//    10
//    10
//    10
//    10
//    3/4 passed
// =============================================================

// =============================================================
//  SECTION 2 - THE INTERVIEW QUESTION, EXPLAINED
//  Q: What is the output?
//  A: 10 (x4), then 3/4 passed.
//
//  WHY: every constructor call prints the module-level `a`
//  (10). After 4 objects: totalTests = 4, passCount = 3
//  (Signup failed). summary() returns "3/4 passed".
//
//  TRAP 1: pramod_fn() is NOT static - calling it on the
//  class fails. Only objects can call it.
//  TRAP 2: a is OUTSIDE the class but still visible inside
//  it - classes close over the surrounding scope.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: static method that returns a greeting
class Helper {
    static greet() {
        return "Hello from Helper";
    }
}
console.log(Helper.greet());
// -> Hello from Helper

// Example 2: instance method vs static method
class Animal {
    constructor(name) {
        this.name = name;
    }
    speak() {              // instance method
        return this.name + " makes a sound";
    }
    static info() {        // static method
        return "Animals are living beings";
    }
}
const dog = new Animal("Dog");
console.log(dog.speak());      // -> Dog makes a sound
console.log(Animal.info());    // -> Animals are living beings

// Example 3: module-level variable used inside a class
let appName = "VWO";
class App {
    static show() {
        return appName;
    }
}
console.log(App.show());
// -> VWO

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: static factory method - builds objects with a
// preset configuration (a real framework pattern)
class TestUser {
    constructor(username, role) {
        this.username = username;
        this.role = role;
    }
    static admin() {
        return new TestUser("admin@vwo.com", "admin");
    }
    static viewer() {
        return new TestUser("viewer@vwo.com", "viewer");
    }
}
const adminUser = TestUser.admin();
const viewerUser = TestUser.viewer();
console.log(adminUser.username + " (" + adminUser.role + ")");
// -> admin@vwo.com (admin)
console.log(viewerUser.username + " (" + viewerUser.role + ")");
// -> viewer@vwo.com (viewer)

// Example 5: static method counting calls (shared state)
class ClickTracker {
    static clicks = 0;
    static registerClick() {
        ClickTracker.clicks++;
    }
    static total() {
        return ClickTracker.clicks;
    }
}
ClickTracker.registerClick();
ClickTracker.registerClick();
ClickTracker.registerClick();
console.log(ClickTracker.total());
// -> 3

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a complete mini test framework - static
// counters + static summary + instance method, exactly the
// teacher's TestRunner but with a pass-rate report
class SpecRunner {
    static total = 0;
    static passed = 0;
    constructor(name, passed) {
        this.name = name;
        SpecRunner.total++;
        if (passed) SpecRunner.passed++;
    }
    describe() {                    // instance method
        return this.name + " -> " + (SpecRunner.passed > 0 ? "run" : "run");
    }
    static summary() {
        const rate = (SpecRunner.passed / SpecRunner.total) * 100;
        return SpecRunner.passed + "/" + SpecRunner.total +
               " passed (" + rate.toFixed(0) + "%)";
    }
}
new SpecRunner("login", true);
new SpecRunner("signup", false);
console.log(SpecRunner.summary());
// -> 1/2 passed (50%)

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: calling an instance method on the class.
//     Wrong:  TestRunner.pramod_fn();  // TypeError
//     Right:  const tr = new TestRunner("x", true);
//             tr.pramod_fn();
//  MISTAKE 2: calling a static method on an object.
//     Wrong:  tr.summary();   // TypeError: not a function
//     Right:  TestRunner.summary();
//  MISTAKE 3: expecting `a` to be a class field.
//     a is a module variable - visible because of scope, not
//     because it belongs to the class.
//  MISTAKE 4: using this.totalTests in the constructor.
//     this.totalTests is an instance field (undefined/own) -
//     use TestRunner.totalTests for the static.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Static methods for class-level logic (summary, factory).
//  * Instance methods for object behaviour (pramod_fn).
//  * Access statics via the class name, never `this` inside
//    instance code (confusing).
//  * Top-level variables are visible to classes - but keep
//    shared config in static fields for clarity.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  | Concept        | JavaScript            | Java                     |
//  |----------------|-----------------------|--------------------------|
//  | Static method  | static summary() {}   | static String summary()  |
//  | Instance method| pramod_fn() {}        | String pramodFn() {}     |
//  | Static counter | static totalTests = 0 | static int totalTests    |
//  | Call static    | TestRunner.summary()  | TestRunner.summary()     |
//  | Call instance  | obj.pramod_fn()       | obj.pramodFn()           |
//
//  Similarities: same static keyword concept, same calling
//  syntax (Class.method vs object.method).
//  Differences: Java requires return types; JS does not.
//  Java static methods cannot use instance fields; JS has
//  the same rule (this refers to the class, not an object).
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is the output of this file?
//     A: 10 printed 4 times, then "3/4 passed".
//  Q2 (Beginner): Why does the constructor print 10?
//     A: `a` is a module-level variable visible inside the
//        class; the constructor logs it on every new.
//  Q3 (Intermediate): Why would
//     TestRunner.pramod_fn() fail?
//     A: pramod_fn is an instance method - it exists on
//        objects, not on the class (not static).
//  Q4 (Intermediate): What is the difference between
//     summary() and pramod_fn()?
//     A: summary is static (class-level, reads shared
//        counters); pramod_fn is instance-level (reads
//        object data via this).
//  Q5 (Senior SDET): Where do you see this pattern in real
//     frameworks?
//     A: TestNG/Playwright reporters: static counters track
//     the whole run and a static summary builds the report -
//     exactly TestRunner.summary().
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Add a static method version() to TestRunner returning
//       "v1.0" and print it.
//    2. Create an object from TestRunner and call
//       pramod_fn() on it.
//    3. Print `a` directly from the module scope.
//  2 MEDIUM:
//    4. Add a static method passRate() that returns the
//       percentage of passes.
//    5. Build a static factory class with two presets
//       (admin(), viewer()).
//  1 HARD:
//    6. Extend SpecRunner with a static skipped counter and a
//       summary that includes skips; simulate 4 tests with
//       one skip and print the report.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. The constructor prints: a) 10 four times  b) 0 four
//     times  c) nothing                                   -> a
//  2. summary() returns: a) "3/4 passed"  b) "4/4 passed"
//     c) "2/4 passed"                                     -> a
//  3. pramod_fn is: a) static  b) instance  c) private    -> b
//  4. TestRunner.pramod_fn() would: a) work  b) TypeError
//     c) print 10                                          -> b
//  5. totalTests after 4 objects: a) 3  b) 4  c) 0        -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Reporters: static counters + static summary() = suite
//    report (TestNG, JUnit, Playwright).
//  * Factories: static admin()/viewer() build preset test
//    users without repeating constructor calls.
//  * Config: static env constants shared across tests.
//  * CI: pass-rate summaries feed dashboards.
//  * The IQ question itself appears in SDET interviews:
//    "what does this class print?".
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Module-level `a` is visible inside the class - scope.
//  * static method: Class.summary(); instance method:
//    obj.pramod_fn().
//  * Calling instance methods on the class -> TypeError.
//  * 4 tests: total=4, pass=3 -> "3/4 passed".
//  * Constructor prints `a` (10) on every new.
//  * Static counters + static summary = reporter pattern.
//  * Real use: suite reports, factories, config.
// =============================================================
