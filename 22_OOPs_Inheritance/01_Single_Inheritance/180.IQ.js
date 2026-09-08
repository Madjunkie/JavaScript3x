// =============================================================
//  TOPIC: POLYMORPHISM VIA OVERRIDING - ONE execute() CALL,
//  MANY TEST TYPES (180.IQ.js)
//  TestCase defines execute(). UnitTest, APITest and E2ETest
//  each OVERRIDE it. The loop calls test.execute() on three
//  DIFFERENT objects with the SAME line of code - and each
//  object runs its own version.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class TestCase {
    execute() {
        console.log("Running generic test");
    }
}
class UnitTest extends TestCase {
    execute() {
        console.log("Running unit test — checking one function");
    }
}
class APITest extends TestCase {
    execute() {
        console.log("Running API test — sending HTTP request");
    }
}
class E2ETest extends TestCase {
    execute() {
        console.log("Running E2E test — opening browser");
    }
}
let tests = [new UnitTest(), new APITest(), new E2ETest()];
tests.forEach(function (test) {
    test.execute();
});

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class TestCase { execute() { ... } }
//    - The PARENT. Provides a DEFAULT execute() printing
//      "Running generic test". Children inherit it unless
//      they override it.
//
//  class UnitTest extends TestCase { execute() { ... } }
//    - Child #1. Overrides execute(): "Running unit test —
//      checking one function".
//
//  class APITest extends TestCase { execute() { ... } }
//    - Child #2. Overrides execute(): "Running API test —
//      sending HTTP request".
//
//  class E2ETest extends TestCase { execute() { ... } }
//    - Child #3. Overrides execute(): "Running E2E test —
//      opening browser".
//
//  let tests = [new UnitTest(), new APITest(), new E2ETest()];
//    - An ARRAY holding three DIFFERENT child objects. JS
//      allows this because each one IS-A TestCase.
//
//  tests.forEach(function (test) { test.execute(); });
//    - Loops over the array. Each iteration calls the SAME
//      method name execute() on a DIFFERENT object.
//    - Runtime dispatch: JS checks each object's own class.
//      UnitTest has its own execute(), APITest has its own,
//      E2ETest has its own -> each prints its own line.
//    - The PARENT's default never runs here, because every
//      child overrode execute().
//
//  Expected output:
//    Running unit test — checking one function
//    Running API test — sending HTTP request
//    Running E2E test — opening browser
//
//  This is POLYMORPHISM: one call site (test.execute())
//  behaving differently per object type. Notice the parent's
//  "Running generic test" is completely unused - a child
//  WITHOUT an override would use it.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  One remote control button labelled "play". Press it on a
//  DVD player and it plays a disc; on a music box it plays a
//  song; on a video game it starts the game. Same button,
//  different machine - different result.
//  execute() is that button. Each test object is a different
//  machine. The loop just presses the button; each object
//  knows what "execute" means for itself.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: the same start() method on two machines
class Vehicle {
    start() {
        console.log("Vehicle starting");
    }
}
class Car extends Vehicle {
    start() {
        console.log("Car engine roaring");
    }
}
class Bike extends Vehicle {
    start() {
        console.log("Bike engine kicking");
    }
}
const rides = [new Car(), new Bike()];
rides.forEach(function (r) {
    r.start();
});
// -> Car engine roaring
// -> Bike engine kicking

// Example 2: the parent's default runs when a child does NOT
// override
class Device {
    status() {
        console.log("Device is online");
    }
}
class Sensor extends Device {
}
new Sensor().status();      // -> Device is online (inherited)

// Example 3: children override the same method with their own
// messages
class Greeter {
    greet() {
        console.log("Hello!");
    }
}
class EnglishGreeter extends Greeter {
    greet() {
        console.log("Hello!");
    }
}
class HindiGreeter extends Greeter {
    greet() {
        console.log("Namaste!");
    }
}
const greeters = [new EnglishGreeter(), new HindiGreeter()];
greeters.forEach(function (g) {
    g.greet();
});
// -> Hello!
// -> Namaste!

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a loop that runs the overridden method AND uses
// the parent's default for a plain object - the parent stays
// useful
class TestCase2 {
    execute() {
        console.log("Running generic test");
    }
}
class SmokeTest extends TestCase2 {
    execute() {
        console.log("Running smoke test - critical paths");
    }
}
const runners = [new TestCase2(), new SmokeTest()];
runners.forEach(function (r) {
    r.execute();
});
// -> Running generic test          (parent's default)
// -> Running smoke test - critical paths   (override)

// Example 5: an override that ALSO calls the parent's version
class BaseWorker {
    work() {
        console.log("Base: doing generic work");
    }
}
class Cleaner extends BaseWorker {
    work() {
        super.work();
        console.log("Cleaner: wiping surfaces");
    }
}
new Cleaner().work();
// -> Base: doing generic work
// -> Cleaner: wiping surfaces

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: an SDET test-runner simulation - the runner loop
// knows NOTHING about the concrete classes; it only calls
// execute(). Adding a new test type requires ZERO changes to
// the runner (Open/Closed principle).
class TestRunner {
    static runAll(tests) {
        console.log("== Running " + tests.length + " tests ==");
        tests.forEach(function (test) {
            test.execute();
        });
    }
}
class RegressionTest extends TestCase {
    execute() {
        console.log("Running regression test — 200 cases");
    }
}
const suite = [
    new UnitTest(),        // from the teacher's classes above
    new APITest(),
    new RegressionTest()
];
TestRunner.runAll(suite);
// -> == Running 3 tests ==
// -> Running unit test — checking one function
// -> Running API test — sending HTTP request
// -> Running regression test — 200 cases
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: expecting ALL four execute() bodies to print
//     (including "Running generic test").
//     Only the three CHILD versions run - each object uses
//     its own override. The parent's default is never called
//     unless a child fails to override or calls
//     super.execute().
//  MISTAKE 2: writing a new test class but not overriding
//     execute().
//     Then it silently runs "Running generic test" - usually
//     not what a new test type should do.
//  MISTAKE 3: switching on the object type instead of using
//     polymorphism.
//     Weak:  if (test instanceof APITest) {...} else if ...
//     Clean: test.execute() - each class knows its own
//     behaviour; adding a class needs no runner change.
//  MISTAKE 4: a typo (Execute) breaks the override silently.
//     class UnitTest extends TestCase {
//         Execute() { ... } }   // NEW method, no override
//     test.execute() would print "Running generic test".
//     Override names must match exactly.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Keep ONE method name (execute) as the contract; let
//    children override the details.
//  * Code against the PARENT type in loops and runners -
//    new children then plug in without changes.
//  * Keep a MEANINGFUL default in the parent so a missing
//    override still behaves sensibly.
//  * Prefer polymorphism over instanceof/switch chains.
//  * Use super.execute() inside an override when the parent's
//    logic must also run.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  This is Java's classic polymorphism via inheritance.
//
//  | Concept       | JavaScript          | Java                        |
//  |---------------|---------------------|-----------------------------|
//  | Parent        | class TestCase      | abstract class TestCase     |
//  | Abstract      | no keyword          | abstract execute()          |
//  | Override      | execute() {...}     | @Override execute()         |
//  | Array of kids | mixed array         | TestCase[] tests            |
//  | Dispatch      | dynamic at runtime  | dynamic at runtime          |
//
//  Similarities: both dispatch execute() to the object's own
//  class at runtime; both let a parent-typed collection hold
//  children; both run the child's override.
//  Differences: Java would likely declare execute() as
//  ABSTRACT (no body) in TestCase, forcing every child to
//  implement it - JS has no abstract keyword, so the parent
//  must provide a default body (or throw) and cannot force
//  children to override. Java types the array (TestCase[]);
//  JS arrays are untyped. Java's compiler catches a missing
//  override only via abstract; JS silently uses the default.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does the forEach loop call on each
//     test object?
//     A: test.execute() - the SAME method name on every
//        object.
//  Q2 (Beginner): Which execute() runs for an APITest?
//     A: APITest's own override - "Running API test —
//        sending HTTP request".
//  Q3 (Intermediate): What is polymorphism?
//     A: One call (test.execute()) behaving differently based
//        on the object's actual type - many forms for one
//        method name.
//  Q4 (Intermediate): What happens to the parent's default
//     execute()?
//     A: It stays on TestCase. It only runs when an object's
//        class does NOT override it (or explicitly calls
//        super.execute()).
//  Q5 (Senior SDET): How does a framework use this pattern
//     for test suites?
//     A: The runner holds a list of tests and calls
//        execute() uniformly - it never knows the concrete
//        type. New test types (regression, smoke) extend
//        TestCase and are added to the list with ZERO runner
//        changes - the Open/Closed principle that keeps
//        frameworks scalable.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the exact output of the original file before
//       running it.
//    2. Add a SmokeTest class that overrides execute() and
//       add it to the tests array.
//    3. Remove the override from one child and predict what
//       its execute() now prints.
//  2 MEDIUM:
//    4. Build a Payment child set (CreditCard/UPI) that
//       overrides pay(amount) and loop over them.
//    5. Write a runner function runAll(tests) that logs the
//       COUNT first, then executes each test (Example 6).
//  1 HARD:
//    6. Build a small framework: TestCase base, three child
//       types, a TestRunner.runAll that prints a summary
//       (passed count) - each child's execute() returns a
//       boolean result the runner aggregates.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. The parent's default "Running generic test" appears in
//     the output:
//     a) once   b) three times   c) never                  -> c
//  2. The array holds objects of:
//     a) one class   b) three different child classes
//     c) only TestCase                                       -> b
//  3. The loop's single line test.execute() runs:
//     a) the same method every time   b) a different
//     override per object   c) a global function            -> b
//  4. E2ETest.execute() prints:
//     a) Running E2E test — opening browser   b) Running
//     generic test   c) Running API test                    -> a
//  5. This behaviour is called:
//     a) overloading   b) polymorphism   c) recursion       -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test runners: the loop over UnitTest/APITest/E2ETest is
//    exactly how Mocha/Jest/Cypress execute collected tests -
//    the framework calls the same run/test method on every
//    suite object.
//  * Custom runners: a TestRunner.runAll(suite) that calls
//    execute() uniformly lets QA teams add test types
//    without touching the runner.
//  * API + UI suites side by side: both extend a common
//    base and the CI script runs them through ONE loop.
//  * Reporting: each test type may override a report()
//    method too, keeping reporters polymorphic.
//  * This is the Open/Closed principle in action - the core
//    stays closed for modification, open for extension.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * TestCase.execute() = default "Running generic test".
//  * UnitTest / APITest / E2ETest override execute().
//  * The array mixes three child types; forEach calls the
//    same test.execute() on each.
//  * The object's OWN class decides which body runs
//    (dynamic dispatch / polymorphism).
//  * The parent's default never prints here - every child
//    overrode it.
//  * A child without an override would use the default.
//  * Original output: the three child lines in array order.
//  * Real use: uniform test execution in runners, Open/
//    Closed framework design.
// =============================================================
