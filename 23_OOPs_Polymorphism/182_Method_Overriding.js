// =============================================================
//  TOPIC: METHOD OVERRIDING - A CHILD REPLACES A PARENT METHOD
//  (182_Method_Overriding.js)
//  Overriding = a child class re-declares a method that already
//  exists in its parent, giving it a NEW version. When you call
//  the method on a child object, the CHILD's version runs - not
//  the parent's.
//  In this file: BaseTest has setup(); APIPage (its child)
//  declares setup() AGAIN with a different message, so the two
//  objects print DIFFERENT text even though they use the same
//  method name.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class BaseTest {
    setup() {
        console.log("Base: open browser");
    }
}

class APIPage extends BaseTest{
    setup() {
        console.log("APITest: open browser");
    }
}

let btest = new BaseTest();
let test = new APIPage();
test.setup();
btest.setup();

// TS = JS + Rules

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class BaseTest { setup() { ... } }
//    - The PARENT class. It has ONE method called setup().
//    - Its version prints "Base: open browser".
//
//  class APIPage extends BaseTest { setup() { ... } }
//    - The CHILD class. It INHERITS setup() from BaseTest...
//      but then it DEFINES setup() AGAIN with a different body.
//    - Re-declaring a parent method in the child = OVERRIDING.
//    - The child's version prints "APITest: open browser".
//    - APIPage still IS-A BaseTest; it just changed what
//      setup() does for itself.
//
//  let btest = new BaseTest();
//    - Creates a BaseTest object (the parent).
//
//  let test = new APIPage();
//    - Creates an APIPage object (the child). `test` is a
//      plain variable name - it has nothing to do with test
//      frameworks; it simply points to the APIPage object.
//
//  test.setup();
//    - Called on the APIPage object -> the CHILD's setup()
//      runs (its own version):
//        -> APITest: open browser
//
//  btest.setup();
//    - Called on the BaseTest object -> the PARENT's setup()
//      runs:
//        -> Base: open browser
//
//  // TS = JS + Rules
//    - A note about TypeScript: TypeScript is JavaScript plus
//      extra RULES (types, @override-style checks) on top.
//
//  Expected output of the whole file:
//    APITest: open browser
//    Base: open browser
//
//  Why two DIFFERENT lines? Because the CHILD overrode the
//  method. Both objects have a method named setup(), but each
//  object runs the version closest to itself: APIPage uses
//  APIPage's setup(), BaseTest uses BaseTest's setup().
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A child inherits a family habit, then decides to do it in
//  his OWN way. The habit has the SAME name, but the child's
//  version replaces the parent's version WHEN THE CHILD does
//  it.
//  BaseTest says "open browser like Base does". APIPage says
//  "open browser MY way". When the APIPage object acts, it
//  uses ITS way. When the BaseTest object acts, it uses the
//  original way.
//  Overriding = same method name, same list of parameters,
//  DIFFERENT body, defined in the child.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: animal sounds - every child overrides speak()
class Animal {
    speak() {
        console.log("Some animal sound");
    }
}
class Dog extends Animal {
    speak() {
        console.log("Woof woof!");
    }
}
class Cat extends Animal {
    speak() {
        console.log("Meow!");
    }
}
const dog = new Dog();
const cat = new Cat();
dog.speak();        // -> Woof woof!  (Dog's version)
cat.speak();        // -> Meow!       (Cat's version)
// The parent Animal.speak() is REPLACED by each child.

// Example 2: overriding a method that takes parameters -
// signature stays the same, body changes
class Employee {
    work(days) {
        console.log("Employee worked " + days + " days");
    }
}
class Developer extends Employee {
    work(days) {
        console.log("Developer wrote code for " + days + " days");
    }
}
const dev = new Developer();
dev.work(5);        // -> Developer wrote code for 5 days
// Same name work(), same parameter (days), new body.

// Example 3: the child can ALSO call the parent's original
// version with super.methodName()
class Car {
    start() {
        console.log("Engine started");
    }
}
class SportsCar extends Car {
    start() {
        super.start();          // run the parent version first
        console.log("NOS engaged!");
    }
}
const sc = new SportsCar();
sc.start();
// -> Engine started     (from Car via super.start())
// -> NOS engaged!       (from SportsCar itself)

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: real browser-automation BASE test classes -
// the same pattern as the teacher's original code
class BaseTest2 {
    setup() {
        console.log("[BASE] launching browser");
    }
    teardown() {
        console.log("[BASE] closing browser");
    }
}
class UITest extends BaseTest2 {
    // override only setup(); teardown() stays inherited
    setup() {
        console.log("[UI] launching browser with UI config");
    }
}
class APITest extends BaseTest2 {
    setup() {
        console.log("[API] no browser needed - using HTTP client");
    }
}
const ui = new UITest();
ui.setup();         // -> [UI] launching browser with UI config
ui.teardown();      // -> [BASE] closing browser  (NOT overridden)
const api = new APITest();
api.setup();        // -> [API] no browser needed - using HTTP client

// Example 5: overriding AND reusing the parent through super
// - common when the child must ADD behaviour, not replace it
class BasePage {
    open() {
        console.log("[PAGE] navigating to URL");
    }
}
class LoginPage extends BasePage {
    open() {
        super.open();                       // parent behaviour
        console.log("[PAGE] waiting for login form");
    }
}
const loginPage = new LoginPage();
loginPage.open();
// -> [PAGE] navigating to URL
// -> [PAGE] waiting for login form
// =============================================================

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: overriding for a polymorphic test runner - ONE
// loop calls setup() on every test type; each object runs its
// OWN overridden version. This is the engine behind real
// test frameworks (JUnit, TestNG, Playwright/Cypress hooks).
class BaseTest3 {
    setup() {
        console.log("[RUNNER] base setup");
    }
    run() {
        console.log("[RUNNER] running steps");
    }
    teardown() {
        console.log("[RUNNER] base teardown");
    }
    // template method: the FRAMEWORK decides the order
    execute() {
        this.setup();
        this.run();
        this.teardown();
    }
}
class UISuite extends BaseTest3 {
    setup() {
        console.log("[UI SUITE] opening browser");
    }
}
class APISuite extends BaseTest3 {
    setup() {
        console.log("[API SUITE] setting auth token");
    }
    run() {
        console.log("[API SUITE] sending HTTP requests");
    }
}
// one array, many behaviours - polymorphism at work
const suites = [new UISuite(), new APISuite()];
suites.forEach(function (suite) {
    console.log("--- starting suite ---");
    suite.execute();
});
// -> --- starting suite ---
// -> [UI SUITE] opening browser      (overridden setup)
// -> [RUNNER] running steps          (inherited run)
// -> [RUNNER] base teardown          (inherited teardown)
// -> --- starting suite ---
// -> [API SUITE] setting auth token  (overridden setup)
// -> [API SUITE] sending HTTP requests (overridden run)
// -> [RUNNER] base teardown          (inherited teardown)
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: confusing OVERRIDING with OVERLOADING.
//     Overriding = child replaces the parent method (SAME
//     name, SAME parameters). Overloading = same method name
//     with DIFFERENT parameters - JavaScript does NOT have
//     overloading at all; a later definition simply replaces
//     the earlier one.
//  MISTAKE 2: changing the parameter list when overriding.
//     class BaseTest { setup(browser) {...} }
//     class APIPage extends BaseTest { setup() {...} }
//     The child version REPLACES the parent's even with a
//     different signature (JS does not check). Callers passing
//     arguments will silently lose them - keep the signature
//     identical.
//  MISTAKE 3: thinking the parent method still runs.
//     When a child overrides a method, the parent's version is
//     NOT executed automatically. If you need it, call
//     super.methodName() explicitly.
//  MISTAKE 4: expecting the PARENT object to use the child's
//     override.
//     btest.setup() in the original file prints the BASE
//     message. Overriding affects the CHILD's objects only;
//     the parent object keeps the parent's behaviour.
//  MISTAKE 5: misspelling the method name and accidentally
//     creating a NEW method instead of overriding.
//     class APIPage extends BaseTest { setupB() {...} }
//     Now APIPage has BOTH setup() (inherited) and setupB()
//     (own) - no override happened, silently. Always double
//     check the spelling.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Override only when the child genuinely needs DIFFERENT
//    behaviour for the same action.
//  * Keep the SAME name and SAME parameters when overriding.
//  * When the child must ADD to the parent's behaviour, call
//    super.methodName() FIRST, then add the child's own lines.
//  * In JavaScript, prefer naming methods clearly (setup(),
//    teardown()) - there is no compiler to catch a misspelled
//    override, unlike Java's @Override.
//  * Use overridden methods + a base template method
//    (this.setup(); this.run();) to let ONE runner drive MANY
//    test types - the polymorphic pattern behind frameworks.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Method overriding exists in BOTH languages and works the
//  same way conceptually.
//
//  | Concept        | JavaScript            | Java                  |
//  |----------------|-----------------------|-----------------------|
//  | Override       | same name + body      | @Override + same name |
//  | Parent method  | super.setup()         | super.setup()         |
//  | Enforced?      | NO (silent)           | @Override check       |
//  | Overloading    | NOT supported         | supported             |
//  | Dynamic lookup | child version runs    | child version runs    |
//
//  Similarities: both languages resolve the method at RUNTIME
//  by the object's actual type - call setup() on an APIPage
//  object and the child's version runs in both. Both use
//  super.setup() to call the parent's version.
//  Differences: Java's @Override annotation makes the compiler
//  FAIL if the signature does not really override anything;
//  JavaScript silently treats a mismatched name as a brand-new
//  method. Java allows method OVERLOADING (same name,
//  different parameters); JavaScript does not. Java is
//  statically typed, so the compiler knows the types; JS
//  decides everything at runtime.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is method overriding?
//     A: A child class re-declares a method that already
//        exists in its parent, with the same name and a new
//        body. When called on a child object, the child's
//        version runs.
//  Q2 (Beginner): In the original file, what does test.setup()
//     print and why?
//     A: "APITest: open browser" - test is an APIPage object,
//        and APIPage OVERRODE setup(), so its own version
//        runs, not BaseTest's.
//  Q3 (Intermediate): How can a child still use the parent's
//     original method after overriding it?
//     A: With super.methodName(), e.g. super.setup() - this
//        calls the parent's version inside the child's
//        override.
//  Q4 (Intermediate): What is the difference between overriding
//     and overloading?
//     A: Overriding replaces a parent method (same name, same
//        parameters, new body). Overloading means several
//        methods with the same name but different parameters -
//        Java supports it, JavaScript does NOT.
//  Q5 (Senior SDET): Where does overriding matter in
//     automation frameworks?
//     A: In base test classes - BaseTest.setup() launches the
//        browser, while APITest overrides setup() to skip the
//        browser and use an HTTP client. A single runner calls
//        setup() on every suite and each suite behaves its own
//        way. Playwright/Cypress hooks and page-object
//        verify()/open() methods are built on the same idea.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the output of the original file BEFORE running
//       it, then run it and confirm.
//    2. Add a third class (MobileTest extends BaseTest) that
//       overrides setup() to print "MobileTest: open app" and
//       call it.
//    3. Create an Animal with eat(), a Dog child that overrides
//       eat(), and call eat() on both objects.
//  2 MEDIUM:
//    4. Add teardown() to BaseTest and override it in APIPage
//       with super.teardown() plus an extra line - then print
//       the output.
//    5. Build the Example 6 runner (BaseTest3 with execute())
//       and add a third suite (DatabaseSuite) that overrides
//       setup() only - confirm execute() needs no changes.
//  1 HARD:
//    6. Build a small test framework: BaseTest with setup()/
//       runSteps()/teardown() and an execute() template method;
//       then three children (UITest, APITest, MobileTest) that
//       override setup() differently. Run all three through one
//       array loop and print each lifecycle.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. Overriding means the child:
//     a) deletes the parent method   b) re-declares a parent
//     method with a new body   c) creates a brand-new method
//                                                   -> b
//  2. In the original file, btest.setup() prints:
//     a) APITest: open browser   b) Base: open browser
//     c) nothing                                    -> b
//  3. To run the parent's original method inside an override,
//     use:
//     a) this.setup()   b) super.setup()   c) parent.setup()
//                                                   -> b
//  4. JavaScript supports method overloading (same name,
//     different parameters):
//     a) yes   b) no   c) only in classes                 -> b
//  5. Calling setup() on an APIPage object runs:
//     a) BaseTest's setup()   b) APIPage's setup()   c) both
//                                                   -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Base test classes: BaseTest.setup() opens the browser;
//    APITest and MobileTest OVERRIDE it for their own
//    environments - exactly the pattern in this teacher file.
//  * Playwright/Cypress: beforeEach/afterEach hooks and
//    custom test base classes are overridden per suite while a
//    runner keeps calling the same hook names.
//  * Page Object Model: BasePage.open() is overridden by
//    LoginPage.open() (adds a wait) while ProductPage keeps
//    the base version - the SAME method name across pages.
//  * API test clients: BaseApiClient.request() overridden by
//    an AuthClient that injects a token first, then calls
//    super.request().
//  * Assertion helpers: base assertEquals-style methods
//    overridden to add screenshot evidence on failure.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Overriding = child re-declares a parent method (same
//    name, same parameters) with a NEW body.
//  * At runtime the OBJECT's own version wins: APIPage calls
//    APIPage.setup(), BaseTest calls BaseTest.setup().
//  * The parent method does NOT run automatically when
//    overridden - call super.methodName() to reuse it.
//  * JS has NO overloading (same name, different parameters) -
//    the later definition simply replaces the earlier one.
//  * JS never checks the override signature (no @Override
//    like Java) - a misspelled name silently creates a new
//    method.
//  * Original file output: APITest: open browser / Base:
//    open browser.
//  * Real use: base test classes, Page Object Model and
//    polymorphic runners (one loop, many behaviours).
// =============================================================
