// =============================================================
//  TOPIC: OVERRIDING WITH super.setup() / super.teardown() -
//  CALLING THE PARENT FROM BOTH SIDES (179_IQ.js)
//  UITest overrides setup() AND teardown(). Inside setup() it
//  calls the parent FIRST (super.setup()), then adds its own
//  step. Inside teardown() it does its own step FIRST, then
//  calls the parent (super.teardown()).
//  This file defines the classes but NEVER creates an object
//  or calls a method - so running it prints NOTHING. The
//  comments below show exactly what WOULD print if we used
//  the class.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class BaseTest {
    constructor(){
        console.log("Parent!")
    }
    setup() {
        console.log("Base: open browser");
    }
    teardown() {
        console.log("Base: close browser");
    }
}
class UITest extends BaseTest {
    constructor(){
        super();
    }
    setup() {
        super.setup(); // UITest will help you to call your parent function. super() - Constrcutor, super.fname() - functions name
        console.log("UI: maximize window");
    }

    teardown() {
        console.log("UI: take screenshot");
        super.teardown();
    }

}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class BaseTest { ... }
//    - The PARENT test class: a constructor that prints
//      "Parent!", plus setup() and teardown().
//
//  constructor(){ console.log("Parent!") }
//    - Parent constructor. Runs when a BaseTest OR a child
//      object is created (children call it via super()).
//
//  setup() { console.log("Base: open browser"); }
//  teardown() { console.log("Base: close browser"); }
//    - The shared lifecycle steps.
//
//  class UITest extends BaseTest { ... }
//    - The CHILD (UI test).
//
//  constructor(){ super(); }
//    - UITest's constructor calls the parent constructor.
//      super() -> prints "Parent!".
//
//  setup() {
//      super.setup(); // UITest will help you to call your
//                     // parent function. super() - Constrcutor,
//                     // super.fname() - functions name
//      console.log("UI: maximize window");
//  }
//    - OVERRIDE of setup(). The teacher's comment explains
//      the rule in their own words:
//        super()        -> calls the parent CONSTRUCTOR
//        super.fname()  -> calls a parent METHOD (function)
//      First super.setup() prints "Base: open browser".
//      Then the child adds "UI: maximize window".
//
//  teardown() {
//      console.log("UI: take screenshot");
//      super.teardown();
//  }
//    - OVERRIDE of teardown(). Note the ORDER is reversed
//      compared to setup(): the child does its own step
//      FIRST ("UI: take screenshot"), THEN calls the parent
//      ("Base: close browser"). super.method() may appear at
//      ANY point inside the override.
//
//  (End of file - no `new UITest()` and no method calls.)
//
//  IMPORTANT: because nothing is instantiated or invoked,
//  running this file prints NOTHING. The teacher built the
//  classes as a reference snippet.
//
//  What WOULD print if we added:
//      let test = new UITest();
//      test.setup();
//      test.teardown();
//    Parent!
//    Base: open browser
//    UI: maximize window
//    UI: take screenshot
//    Base: close browser
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  Think of a school morning routine. The PARENT's rules:
//  "brush teeth, then leave." The child follows them, but
//  adds their own step before or after.
//  super.setup() = "do the family rule first, then mine".
//  super.teardown() = "do mine first, then the family rule".
//  The teacher's comment is the golden rule:
//    super()        = parent's CONSTRUCTOR
//    super.fname()  = parent's FUNCTION (method)
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: parent-first override (like setup())
class Machine {
    start() {
        console.log("Machine: power on");
    }
}
class WashingMachine extends Machine {
    start() {
        super.start();
        console.log("WashingMachine: fill water");
    }
}
new WashingMachine().start();
// -> Machine: power on
// -> WashingMachine: fill water

// Example 2: child-first override (like teardown())
class Account {
    close() {
        console.log("Account: logout");
    }
}
class AdminAccount extends Account {
    close() {
        console.log("AdminAccount: save audit log");
        super.close();
    }
}
new AdminAccount().close();
// -> AdminAccount: save audit log
// -> Account: logout

// Example 3: constructor with super() - the parent's
// constructor runs first
class Vehicle {
    constructor() {
        console.log("Vehicle: created");
    }
}
class Car extends Vehicle {
    constructor() {
        super();
        console.log("Car: created");
    }
}
new Car();
// -> Vehicle: created
// -> Car: created

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: setup AND teardown both overridden - the exact
// UITest pattern, but actually RUN
class BaseTest2 {
    setup() {
        console.log("Base: open browser");
    }
    teardown() {
        console.log("Base: close browser");
    }
}
class UITest2 extends BaseTest2 {
    setup() {
        super.setup();
        console.log("UI: maximize window");
    }
    teardown() {
        console.log("UI: take screenshot");
        super.teardown();
    }
}
const ui = new UITest2();
ui.setup();
ui.teardown();
// -> Base: open browser
// -> UI: maximize window
// -> UI: take screenshot
// -> Base: close browser

// Example 5: an override that calls the parent TWICE
class Countdown {
    tick() {
        console.log("tick");
    }
}
class DoubleTick extends Countdown {
    tick() {
        super.tick();
        super.tick();
    }
}
new DoubleTick().tick();
// -> tick
// -> tick

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: the full SDET lifecycle - run() drives setup and
// teardown; both are overridden with super so shared steps
// always run exactly once
class TestBase {
    constructor(name) {
        this.name = name;
        console.log("TestBase: registered " + name);
    }
    setup() {
        console.log("TestBase: open browser");
    }
    teardown() {
        console.log("TestBase: close browser");
    }
    run() {
        this.setup();        // calls the OVERRIDDEN setup
        console.log("Running test: " + this.name);
        this.teardown();     // calls the OVERRIDDEN teardown
    }
}
class APITest extends TestBase {
    constructor(name) {
        super(name);         // parent registers the name
    }
    setup() {
        super.setup();       // shared: open browser
        console.log("API: set auth token");
    }
    teardown() {
        console.log("API: print response summary");
        super.teardown();    // shared: close browser
    }
}
const apiTest = new APITest("Login API");
// -> TestBase: registered Login API
apiTest.run();
// -> TestBase: open browser
// -> API: set auth token
// -> Running test: Login API
// -> API: print response summary
// -> TestBase: close browser
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking super.fname() is only for overrides.
//     super.method() works in ANY child method - bark() in
//     an earlier file called super.foo() without overriding
//     anything. It simply runs the parent's method.
//  MISTAKE 2: confusing super() with super.method().
//     super() alone = parent CONSTRUCTOR (only legal inside
//     a child constructor). super.setup() = parent METHOD.
//     The teacher's comment spells this out.
//  MISTAKE 3: forgetting super() in a child constructor.
//     class UITest extends BaseTest {
//         constructor(){ this.x = 1; }   // ReferenceError
//     }
//     A child constructor MUST call super() before this.
//  MISTAKE 4: assuming the ORDER of super calls is fixed.
//     setup() puts super.setup() FIRST; teardown() puts
//     super.teardown() LAST. Both are valid - order depends
//     on what the child needs to do before/after the parent.
//  MISTAKE 5: expecting this file to print something.
//     It only DEFINES classes. No object is created, no
//     method is called -> running it prints NOTHING. Add
//     `new UITest()` + calls to see the output.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * super() first in child constructors - always.
//  * When overriding, decide the ORDER consciously:
//    parent-first (setup) or child-first (teardown).
//  * Reuse the parent with super.method() so shared steps
//    live in ONE place (BaseTest).
//  * Keep the parent's setup/teardown meaningful even for
//    children that do not override them.
//  * A snippet file that only DEFINES classes is fine for
//    reference, but add a small runnable demo (or an
//    explanation like this one) so the output is visible.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  super() / super.method() map directly to Java.
//
//  | Concept          | JavaScript        | Java                        |
//  |------------------|-------------------|-----------------------------|
//  | Parent ctor      | super()           | super()                     |
//  | Parent method    | super.setup()     | super.setup()               |
//  | Must be first?   | before this       | first statement             |
//  | Implicit?        | NO - must write   | yes, if constructor omits it|
//  | @Override        | none              | optional annotation         |
//
//  Similarities: both use super() and super.method(); both
//  allow super.method() anywhere in the child method.
//  Differences: Java inserts an implicit super() when the
//  child constructor does not write one; JavaScript THROWS a
//  ReferenceError if a derived constructor never calls
//  super(). Java requires super() to be the literal FIRST
//  statement; JS only requires it before the first `this`
//  use. Java can annotate with @Override; JS cannot.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is the difference between super() and
//     super.fname()?
//     A: super() calls the parent CONSTRUCTOR (inside a
//        child constructor). super.fname() calls a parent
//        METHOD anywhere in the child.
//  Q2 (Beginner): Does this file print anything when run?
//     A: No - it only defines BaseTest and UITest. Nothing
//        is instantiated or invoked.
//  Q3 (Intermediate): In UITest.setup(), why call
//     super.setup() first?
//     A: So the shared browser-opening step runs before the
//        UI-specific maximize step. Order expresses
//        dependency: parent's step first.
//  Q4 (Intermediate): Can super.teardown() appear in the
//     MIDDLE or at the START of an override?
//     A: Yes. super.method() is a normal call; it can be
//        anywhere in the child method (teardown() puts its
//        own step first, then calls the parent).
//  Q5 (Senior SDET): Why does a framework base class expose
//     setup/teardown that children override with super?
//     A: Because shared lifecycle (open browser, close
//        browser) must run for EVERY test exactly once. The
//        child overrides to ADD steps, and super.setup()
//        guarantees the shared part still runs - the
//        Template Method pattern at the heart of test
//        frameworks.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Add `let test = new UITest(); test.setup();
//       test.teardown();` to the original file and run it.
//    2. Write a child of BaseTest WITHOUT overriding setup()
//       - what prints when you call setup()?
//    3. Create a MobileTest that overrides teardown() to
//       print "UI: close app" BEFORE super.teardown().
//  2 MEDIUM:
//    4. Build the BaseTest2/UITest2 pattern (Example 4) with
//       a THIRD class APITest2 that overrides setup() only.
//    5. Make a child constructor that calls super() and
//       prints its own line AFTER - verify the order.
//  1 HARD:
//    6. Build the TestBase/APITest lifecycle (Example 6) and
//       add a UITest sibling; run both in an array and
//       confirm every shared step runs exactly once per
//       test.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. Running this file prints:
//     a) Parent!   b) nothing   c) Base: open browser     -> b
//  2. super() calls the parent's:
//     a) method   b) constructor   c) class               -> b
//  3. super.setup() calls the parent's:
//     a) constructor   b) setup() method   c) this        -> b
//  4. In UITest.setup(), the FIRST line that prints is:
//     a) UI: maximize window   b) Base: open browser
//     c) Parent!                                           -> b
//  5. In UITest.teardown(), the LAST line that prints is:
//     a) UI: take screenshot   b) Base: close browser
//     c) Parent!                                           -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test frameworks: base classes define
//    setup()/teardown() (or beforeEach/afterEach); children
//    override them and call super so shared steps always
//    run - the exact Template Method pattern here.
//  * Playwright/Cypress: beforeAll/afterAll in a base spec;
//    UI specs override and call super to keep the browser
//    launch + teardown.
//  * Screenshot-on-failure: teardown() override that takes a
//    screenshot FIRST, then super.teardown() closes the
//    browser - the order in UITest.teardown() is precisely
//    the production need.
//  * API suites: setup() adds auth headers after the parent
//    opens the request context.
//  * Maintainability: change the browser in BaseTest once;
//    every child that used super.setup() inherits the fix.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * super()        = parent CONSTRUCTOR (child constructor
//                     only).
//  * super.fname()  = parent METHOD (anywhere in child).
//  * UITest.setup(): super.setup() FIRST, then own step.
//  * UITest.teardown(): own step FIRST, then
//    super.teardown() - order is a choice.
//  * This file only DEFINES classes -> prints NOTHING.
//  * Would-print sequence: Parent! / Base: open browser /
//    UI: maximize window / UI: take screenshot / Base:
//    close browser.
//  * Real use: framework base classes with lifecycle hooks,
//    screenshot-first teardown, shared setup via super.
// =============================================================
