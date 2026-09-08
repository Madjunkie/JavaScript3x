// =============================================================
//  TOPIC: SINGLE INHERITANCE + METHOD OVERRIDING (178_IQ.js)
//  APITest extends BaseTest and OVERRIDES the inherited
//  setup() method with its own version. Calling test.setup()
//  runs the CHILD's version, not the parent's.
//  This file is an IQ-style snippet: same method name in both
//  classes - which one wins?
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class BaseTest {
    setup() {
        console.log("Base: open browser");
    }
}
class APITest extends BaseTest {
    setup() {
        console.log("APITest: open browser");
    }
}

let test = new APITest();
test.setup();

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class BaseTest { setup() { ... } }
//    - The PARENT. Defines setup() that prints
//      "Base: open browser".
//
//  class APITest extends BaseTest { setup() { ... } }
//    - The CHILD. It INHERITS setup() from BaseTest, but
//      then OVERRIDES it: it writes its OWN setup() with the
//      same name, printing "APITest: open browser".
//    - Override = same method name + same parameters + a new
//      body. The child's version REPLACES the parent's for
//      APITest objects.
//
//  let test = new APITest();
//    - Creates ONE APITest object. Its type is APITest, NOT
//      BaseTest.
//
//  test.setup();
//    - JavaScript looks for setup() on the object's OWN
//      class FIRST. APITest HAS its own setup(), so that one
//      runs. The parent's version is shadowed/overridden.
//
//  Expected output:
//    APITest: open browser
//
//  If the line were `let test = new BaseTest()`, the output
//  would instead be "Base: open browser" - the method that
//  runs depends on the OBJECT's class, not on where the call
//  is written. This is the seed of polymorphism.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A child inherits the family business, then changes how the
//  work is done. The sign still says "setup()", but the
//  child's shop does it its own way.
//  Overriding = same name, new body. When you call
//  test.setup(), JavaScript asks: "which class made this
//  object?" APITest made it - so APITest's setup() runs.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: the classic output-prediction - which class wins?
class Animal {
    sound() {
        console.log("generic sound");
    }
}
class Dog extends Animal {
    sound() {
        console.log("Woof!");
    }
}
const d = new Dog();
d.sound();              // -> Woof! (Dog's override wins)

// Example 2: without an override, the parent's version runs
class Bird {
    fly() {
        console.log("bird flies");
    }
}
class Sparrow extends Bird {
}
const sp = new Sparrow();
sp.fly();               // -> bird flies (inherited, no override)

// Example 3: a child can override and STILL call the parent
// version with super.method()
class Employee {
    start() {
        console.log("Employee: clock in");
    }
}
class RemoteEmployee extends Employee {
    start() {
        super.start();              // parent first
        console.log("RemoteEmployee: open laptop");
    }
}
const re = new RemoteEmployee();
re.start();
// -> Employee: clock in
// -> RemoteEmployee: open laptop

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: the SDET base-test pattern with override - each
// child sets up differently, same method name
class BaseTest2 {
    setup() {
        console.log("Base: open browser");
    }
}
class UITest extends BaseTest2 {
    setup() {
        console.log("UI: open browser + maximize window");
    }
}
class MobileTest extends BaseTest2 {
    setup() {
        console.log("Mobile: start appium session");
    }
}
const tests2 = [new UITest(), new MobileTest()];
tests2.forEach(function (t2) {
    t2.setup();
});
// -> UI: open browser + maximize window
// -> Mobile: start appium session

// Example 5: super.setup() inside an override - parent's
// shared logic plus the child's extra step
class BaseTest3 {
    setup() {
        console.log("Base: open browser");
    }
}
class APITest3 extends BaseTest3 {
    setup() {
        super.setup();               // reuse the shared step
        console.log("API: set auth token");
    }
}
new APITest3().setup();
// -> Base: open browser
// -> API: set auth token

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: the full framework-style lifecycle - a base test
// that defines setup/teardown, with one child overriding both
// and calling super to keep the shared behaviour
class BaseTestLifecycle {
    setup() {
        console.log("Base: open browser");
    }
    teardown() {
        console.log("Base: close browser");
    }
}
class SmokeTest extends BaseTestLifecycle {
    setup() {
        super.setup();                      // shared step
        console.log("Smoke: navigate to home");
        console.log("Smoke: wait for banner");
    }
    teardown() {
        console.log("Smoke: save screenshot");
        super.teardown();                   // shared step
    }
    run() {
        this.setup();
        console.log("Smoke: assert 3 critical flows");
        this.teardown();
    }
}
new SmokeTest().run();
// -> Base: open browser
// -> Smoke: navigate to home
// -> Smoke: wait for banner
// -> Smoke: assert 3 critical flows
// -> Smoke: save screenshot
// -> Base: close browser
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: expecting BOTH setup() versions to print.
//     Wrong guess: test.setup() prints "Base: open browser"
//     AND "APITest: open browser".
//     Reality: only the CHILD's version runs, because
//     APITest overrode setup(). The parent's version is not
//     called unless the child writes super.setup().
//  MISTAKE 2: a typo in the override name creates a NEW
//     method instead of overriding.
//     Wrong:  class APITest extends BaseTest {
//                 SetUp() { ... } }   // capital S
//     Reality: SetUp is a brand-new method; test.setup()
//     still calls the PARENT's setup(). Override names must
//     match EXACTLY (no @Override warning in JS, unlike
//     Java).
//  MISTAKE 3: thinking `let test = new APITest()` is a
//     BaseTest object.
//     It is an APITest object (which IS-A BaseTest). The
//     class written after `new` decides which override runs.
//  MISTAKE 4: forgetting the override still has access to
//     the parent version.
//     Inside APITest.setup(), super.setup() runs BaseTest's
//     setup() - useful when the parent's step must stay.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Use overriding when children share a method NAME but
//    need their own behaviour.
//  * Keep override signatures identical (name + parameters).
//  * When an override must keep the shared parent logic,
//    call super.method() inside it.
//  * Call methods through the object (test.setup()), never
//    guess the class - let the object's own type decide.
//  * Name base classes clearly (BaseTest) so overrides are
//    easy to spot.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Overriding works the same way in Java.
//
//  | Concept       | JavaScript          | Java                         |
//  |---------------|---------------------|------------------------------|
//  | Override      | setup() { ... }     | @Override setup() { ... }    |
//  | Annotation    | none                | @Override (optional)         |
//  | Call parent   | super.setup()       | super.setup()                |
//  | Runtime pick  | dynamic dispatch    | dynamic dispatch             |
//
//  Similarities: both run the child's override when the
//  object is a child; both use super.method() for the parent
//  version; both allow only one direct parent.
//  Differences: Java's @Override lets the compiler VERIFY
//  the signature - a typo fails compilation. JS has no such
//  check; a wrongly spelled "override" silently creates a
//  new method and the parent's version keeps running. Java
//  would type the child object (APITest test = new
//  APITest()); JS is untyped.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): test.setup() prints which line?
//     A: "APITest: open browser" - APITest overrode setup(),
//        so its own version wins.
//  Q2 (Beginner): What is overriding?
//     A: A child defines a method with the SAME name as the
//        parent, replacing the parent's behaviour for its
//        own objects.
//  Q3 (Intermediate): How does the child run the parent's
//     setup() too?
//     A: Call super.setup() inside the override.
//  Q4 (Intermediate): What decides which setup() runs?
//     A: The object's actual class at runtime (dynamic
//        dispatch) - new APITest() picks APITest.setup().
//  Q5 (Senior SDET): Why override setup() in a base-test
//     framework?
//     A: Every test type sets up differently (UI opens a
//        browser, API sets a token, mobile starts Appium).
//        The runner calls test.setup() on each object
//        uniformly, and each class supplies its own steps -
//        keeping the framework open for new test types.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the output of Example 1 (Dog) before running
//       it.
//    2. Make a Cat class override sound() to print "Meow!"
//       and add it to Example 1's calls.
//    3. Write a child WITHOUT an override (like Sparrow) and
//       confirm the parent's method runs.
//  2 MEDIUM:
//    4. Build a MobileTest that overrides setup() AND calls
//       super.setup() (like Example 5).
//    5. Create three children of BaseTest2 (UI/Mobile/API)
//       and loop over them calling setup().
//  1 HARD:
//    6. Build a lifecycle base (setup/teardown) with two
//       children (Smoke, Regression) that override both with
//       super calls, plus a run() that executes the full
//       lifecycle - then run all children in a loop.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. test.setup() prints:
//     a) Base: open browser   b) APITest: open browser
//     c) both lines                                        -> b
//  2. APITest.setup() REPLACES BaseTest.setup() for APITest
//     objects. This is called:
//     a) overloading   b) overriding   c) hoisting         -> b
//  3. To also run the parent's setup(), the child writes:
//     a) super.setup()   b) this.setup()   c) Base.setup()  -> a
//  4. new APITest() creates an object whose type is:
//     a) BaseTest   b) APITest   c) both equally          -> b
//  5. If the override were spelled SetUp, calling
//     test.setup() would run:
//     a) the child's new method   b) the PARENT's setup()
//     c) an error                                           -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Base-test frameworks (TestNG/JUnit-style in JS):
//    BaseTest.setup() opens the browser; APITest, UITest and
//    MobileTest override setup() for their own needs.
//  * Playwright/Cypress: a base test class defines
//    beforeAll/afterAll or beforeEach/afterEach; children
//    override hooks and call super to keep shared setup.
//  * Page Object Model: BasePage.verify() overridden per
//    page (LoginPage verifies fields, DashboardPage verifies
//    menus) - the same pattern as 181.IQ.js.
//  * Framework extensibility: adding a NEW test type needs
//    no runner change - just a new child class with its own
//    setup() override.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * APITest extends BaseTest = single inheritance.
//  * Override = same method name + own body.
//  * test.setup() runs the CHILD's version
//    ("APITest: open browser").
//  * The parent's version still exists - super.setup()
//    calls it.
//  * The class after `new` decides which method runs.
//  * A typo in the override name = silent new method (no
//    compiler warning in JS).
//  * Original file output: APITest: open browser.
//  * Real use: base-test frameworks, overridden hooks and
//    page verify() methods.
// =============================================================
