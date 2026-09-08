// =============================================================
//  TOPIC: ABSTRACT CLASSES - THE TEST LIFECYCLE TEMPLATE (216)
//  An ABSTRACT class is a half-finished blueprint: it may
//  declare ABSTRACT methods (signature only - no body) that
//  every SUBCLASS must implement, plus normal methods with
//  real bodies that subclasses inherit.
//  BaseTest is the classic SDET pattern: it forces every test
//  type (UI, API...) to implement setup(), execute() and
//  teardown(). The teacher also included abstract loan() and
//  a normal loan1() - see the notes below.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

abstract class BaseTest{
    protected testName: string;
    constructor(testName: string) {
        this.testName = testName;
    }

    abstract setup(): void;
    abstract execute(): void;
    abstract teardown(): void;
    abstract loan(): void;
    
    loan1(): void {
        console.log("Hi");
    }
}

class UITest extends BaseTest {
    setup(): void {
        console.log("  Setup: launch browser");
    }
    execute(): void {
        console.log("  Execute: click buttons, fill forms");
    }
    teardown(): void {
        console.log("  Teardown: close browser");
    }
    loan(): void {
        console.log("  GIVE LOAN");
    }
}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  abstract class BaseTest { ... }
//    - Declares an ABSTRACT class. Two consequences:
//        1. You CANNOT create it directly: new BaseTest(...)
//           is a compile error.
//        2. It exists to be EXTENDED by concrete subclasses.
//
//  protected testName: string;
//  constructor(testName: string) { this.testName = testName; }
//    - A protected field set by the constructor - subclasses
//      can read testName; outside code cannot.
//
//  abstract setup(): void;
//  abstract execute(): void;
//  abstract teardown(): void;
//    - THREE ABSTRACT methods - the SDET test lifecycle.
//    - They have SIGNATURES ONLY (no body, ends with ;).
//    - Every concrete subclass MUST implement all three -
//      the compiler enforces it.
//
//  abstract loan(): void;
//    - A FOURTH abstract method (the teacher's example topic
//      seems borrowed from a bank-loan demo - preserved).
//    - UITest must implement it too.
//
//  loan1(): void { console.log("Hi"); }
//    - A NORMAL (non-abstract) method WITH a body. Subclasses
//      inherit it as-is and may override it.
//    - (Note: loan() and loan1() are unrelated to test
//      automation - the teacher reused a loan-themed example
//      to show abstract + concrete methods side by side.)
//
//  class UITest extends BaseTest { ... }
//    - A CONCRETE subclass. Because it is not abstract, it
//      MUST implement every abstract method: setup(),
//      execute(), teardown() AND loan(). All four are present.
//
//  setup()  -> "  Setup: launch browser"
//  execute() -> "  Execute: click buttons, fill forms"
//  teardown() -> "  Teardown: close browser"
//  loan()   -> "  GIVE LOAN"
//    - Four real implementations, each printing its step.
//    - loan1() is INHERITED (not overridden here).
//
//  IMPORTANT: NO object is created and no method is called -
//  running this file prints NOTHING. It only DECLARES the
//  template and one concrete class (examples below print).
//
//  WHAT THE COMPILER ENFORCES: if UITest forgot teardown(),
//  the file would NOT compile - abstract members must all be
//  implemented by the first concrete subclass.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A SCHOOL EXAM RULES SHEET says every student MUST answer
//  Section A, Section B and Section C. The sheet does not
//  contain the answers - each student writes their own.
//  BaseTest is the rules sheet: it lists the questions every
//  test must answer (setup, execute, teardown) but leaves the
//  answers to each test type. UITest "answered" them with
//  browser steps; an APITest would answer with HTTP steps.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: USING the teacher's UITest - create it and run
// its lifecycle
const uiTest = new UITest("UI Test");
uiTest.setup();
uiTest.execute();
uiTest.teardown();
uiTest.loan1();     // inherited concrete method
// ->   Setup: launch browser
// ->   Execute: click buttons, fill forms
// ->   Teardown: close browser
// -> Hi
// ("UI Test" is passed to BaseTest's constructor and stored in
//  the protected testName field - see Example 5 for a public
//  way to read it.)

// Example 2: a SECOND concrete subclass - an API test with the
// same four required methods
class APITest extends BaseTest {
    constructor() {
        super("API Suite");
    }
    setup(): void {
        console.log("  Setup: set auth token");
    }
    execute(): void {
        console.log("  Execute: send HTTP requests");
    }
    teardown(): void {
        console.log("  Teardown: clear token");
    }
    loan(): void {
        console.log("  API loan check: N/A");
    }
}
const apiTest = new APITest();
apiTest.setup();
apiTest.execute();
apiTest.teardown();
apiTest.loan();
// ->   Setup: set auth token
// ->   Execute: send HTTP requests
// ->   Teardown: clear token
// ->   API loan check: N/A
// (testName is protected - it is readable INSIDE the class and
//  its subclasses, but not from top level. Example 5 shows a
//  public run() that prints it.)

// Example 3: you CANNOT instantiate the abstract class
// directly - the compiler refuses
// const base = new BaseTest("x");
// -> ERROR: Cannot create an instance of an abstract class.
// Abstract classes are templates, not objects.

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: an abstract method with PARAMETERS and a RETURN
// type - abstract does not mean "no signature details"
abstract class Validator {
    abstract validate(input: string): boolean;
    // a CONCRETE helper subclasses inherit for free
    checkNotEmpty(input: string): boolean {
        return input.trim().length > 0;
    }
}
class EmailValidator extends Validator {
    validate(input: string): boolean {
        return input.includes("@") && this.checkNotEmpty(input);
    }
}
class PhoneValidator extends Validator {
    validate(input: string): boolean {
        return /^[0-9]{10}$/.test(input);
    }
}
const emailCheck = new EmailValidator();
console.log(emailCheck.validate("qa@test.com"));   // -> true
console.log(emailCheck.validate("nope"));          // -> false
const phoneCheck = new PhoneValidator();
console.log(phoneCheck.validate("9876543210"));    // -> true
console.log(phoneCheck.validate("123"));           // -> false

// Example 5: the SDET pattern - BaseTest with a public runner
// method that CALLS the abstract methods (template method
// pattern). This is the real value of abstract classes.
abstract class TestBase2 {
    protected testName: string;
    constructor(testName: string) {
        this.testName = testName;
    }
    abstract setup(): void;
    abstract execute(): void;
    abstract teardown(): void;
    // template method - the ORDER is fixed here, the STEPS
    // come from each subclass
    public run(): void {
        console.log("=== " + this.testName + " ===");
        this.setup();
        this.execute();
        this.teardown();
        console.log("=== done ===");
    }
}
class LoginUITest extends TestBase2 {
    constructor() {
        super("Login UI Test");
    }
    setup(): void {
        console.log("launch browser -> open /login");
    }
    execute(): void {
        console.log("type credentials -> click login");
    }
    teardown(): void {
        console.log("close browser");
    }
}
const loginTest = new LoginUITest();
loginTest.run();
// -> === Login UI Test ===
// -> launch browser -> open /login
// -> type credentials -> click login
// -> close browser
// -> === done ===
// The runner is written ONCE in the abstract class; every
// subclass gets the correct lifecycle for free.

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a polymorphic SUITE RUNNER - an array typed with
// the abstract class runs every test type through the same
// template. This is how real frameworks execute suites.
abstract class AbstractTest {
    protected testName: string;
    constructor(testName: string) {
        this.testName = testName;
    }
    public abstract setup(): void;
    public abstract execute(): void;
    public abstract teardown(): void;
    public run(): void {
        console.log(">>> " + this.testName);
        this.setup();
        this.execute();
        this.teardown();
    }
}
class UISuite2 extends AbstractTest {
    constructor() {
        super("UI Suite");
    }
    setup(): void { console.log("  [UI] open browser"); }
    execute(): void { console.log("  [UI] run UI steps"); }
    teardown(): void { console.log("  [UI] close browser"); }
}
class APISuite2 extends AbstractTest {
    constructor() {
        super("API Suite");
    }
    setup(): void { console.log("  [API] set token"); }
    execute(): void { console.log("  [API] send requests"); }
    teardown(): void { console.log("  [API] clear token"); }
}
class MobileSuite2 extends AbstractTest {
    constructor() {
        super("Mobile Suite");
    }
    setup(): void { console.log("  [MOBILE] start emulator"); }
    execute(): void { console.log("  [MOBILE] run app steps"); }
    teardown(): void { console.log("  [MOBILE] stop emulator"); }
}
const suites: AbstractTest[] = [
    new UISuite2(),
    new APISuite2(),
    new MobileSuite2()
];
suites.forEach(function (suite) {
    suite.run();
});
// -> >>> UI Suite
// ->   [UI] open browser
// ->   [UI] run UI steps
// ->   [UI] close browser
// -> >>> API Suite
// ->   [API] set token
// ->   [API] send requests
// ->   [API] clear token
// -> >>> Mobile Suite
// ->   [MOBILE] start emulator
// ->   [MOBILE] run app steps
// ->   [MOBILE] stop emulator
// Adding a DatabaseSuite later = one new class; the runner
// and the abstract class never change.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: trying to create an abstract class.
//     new BaseTest("x") is a compile error - abstract classes
//     are templates. Always extend them.
//  MISTAKE 2: forgetting to implement an abstract method in
//     the concrete subclass.
//     If UITest omitted teardown(), the file would not
//     compile - every abstract member must be implemented.
//  MISTAKE 3: giving an abstract method a body.
//     abstract setup(): void { ... } is an error. Abstract
//     methods end with a semicolon - no body.
//  MISTAKE 4: confusing abstract and concrete methods.
//     loan() abstract = must be implemented. loan1() concrete
//     = inherited as-is (and optional to override).
//  MISTAKE 5: expecting this teacher file to print something.
//     It declares classes only - nothing is instantiated or
//     called, so running it prints NOTHING (the AI examples
//     print).
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Model the test LIFECYCLE (setup/execute/teardown) as
//    abstract methods in a base class - every suite must
//    implement them.
//  * Put the RUNNER (template method) in the abstract class -
//    order is fixed once; steps come from subclasses.
//  * Use protected fields (testName) for data subclasses need;
//    expose via public methods when tests must read them.
//  * Name the base clearly (BaseTest, AbstractTest) and keep
//    abstract members FOCUSED - this is the framework contract.
//  * Code against the abstract type in arrays/parameters to
//    run any suite polymorphically.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept        | TypeScript              | Java            |
//  |----------------|-------------------------|-----------------|
//  | Abstract class | abstract class BaseTest | abstract class BaseTest |
//  | Abstract method| abstract setup(): void  | abstract void setup(); |
//  | Concrete method| loan1(): void { }       | void loan1() { } |
//  | Instantiate?   | NO                      | NO              |
//
//  Similarities: nearly identical - abstract classes cannot be
//  instantiated, abstract methods must be implemented by the
//  first concrete subclass, and both support normal methods.
//  Differences: Java uses abstract class + @Override and is
//  runtime-typed; TS erases abstract markers (compile-time
//  only). Java classes are single-inheritance like TS. TS
//  also offers interfaces for pure contracts; Java 8+
//  interfaces have default methods, making the line between
//  abstract class and interface thinner in Java.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is an abstract class?
//     A: A half-finished blueprint that cannot be created
//        directly. It declares abstract methods (signatures
//        only) that subclasses MUST implement, plus normal
//        methods they inherit.
//  Q2 (Beginner): Does this file print anything?
//     A: No - BaseTest and UITest are declared but nothing is
//        instantiated or called.
//  Q3 (Intermediate): Abstract class vs interface - when do
//     you use which?
//     A: Use an abstract class when subclasses share STATE
//        (fields like testName) and CONCRETE behaviour (a
//        run() template method) plus required methods. Use an
//        interface for a pure contract with no implementation.
//  Q4 (Intermediate): What happens if UITest forgets loan()?
//     A: The file does not compile - a concrete subclass must
//        implement every abstract method inherited.
//  Q5 (Senior SDET): Why are abstract classes central to test
//     frameworks?
//     A: They encode the lifecycle contract: setup/execute/
//     teardown are abstract; run() is a template method. Any
//     new suite type (UI, API, mobile, DB) extends the base,
//     implements the steps, and joins the runner unchanged -
//     framework growth without core edits.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the output of this file (nothing!), then run
//       it to confirm.
//    2. Instantiate UITest and call setup/execute/teardown.
//    3. Add a MobileTest class extending BaseTest and implement
//       all four abstract methods.
//  2 MEDIUM:
//    4. Add a concrete closeReport() method to BaseTest and
//       call it from UITest.
//    5. Build the TestBase2 template (Example 5) and add a
//       second subclass that overrides teardown() with its own
//       steps.
//  1 HARD:
//    6. Build the polymorphic suite runner (Example 6) with
//       three suite classes and a runAll(suites: AbstractTest[])
//       function - then add a DatabaseSuite2 and prove no core
//       code changes.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. An abstract class can be:
//     a) instantiated freely   b) only extended
//     c) used like an interface                        -> b
//  2. Abstract methods have:
//     a) full bodies   b) signatures only   c) default
//     implementations                                   -> b
//  3. UITest MUST implement:
//     a) setup, execute, teardown, loan   b) only setup
//     c) loan1 as well                                 -> a
//  4. loan1() is:
//     a) abstract   b) concrete - inherited by UITest
//     c) private                                        -> b
//  5. Running this file prints:
//     a) four lines   b) Hi   c) nothing               -> c
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test lifecycle bases: BaseTest forces setup/execute/
//    teardown on every suite - the backbone of JUnit/TestNG
//    style runners.
//  * Template method pattern: run() in the abstract class
//    fixes ordering while subclasses supply steps.
//  * Playwright/Cypress custom classes: base test classes with
//    abstract hooks map to beforeEach/afterEach behaviour.
//  * Page objects: abstract BasePage with abstract open()/
//    verify() and concrete shared helpers.
//  * API clients: abstract client with abstract auth() and
//    concrete request() utilities.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Abstract class = template: cannot be instantiated, meant
//    to be extended.
//  * abstract setup()/execute()/teardown()/loan() - signatures
//    only; concrete subclasses MUST implement all.
//  * loan1() is concrete - inherited with its body.
//  * protected testName - shared state for subclasses.
//  * UITest implements all four abstract methods.
//  * Teacher file prints NOTHING (declaration only).
//  * Template method (run()) + abstract steps = framework
//    lifecycle pattern.
//  * Real use: test lifecycle bases, polymorphic suite
//    runners, abstract page objects and API clients.
// =============================================================
