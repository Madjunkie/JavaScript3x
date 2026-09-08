// =============================================================
//  TOPIC: CLASSES - REAL-WORLD CONSTRUCTOR (161_Real_Conss.js)
//  A TestCase class - the most SDET-relevant example in this
//  chapter. Each test case has:
//    name, status, priority   (attributes - set in ctor)
//    display()                (behaviour - prints the row)
//  Two test case objects are built and displayed.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class TestCase{
    constructor(name, status, priority){
        this.name = name;
        this.status = status;
        this.priority = priority;

    }

    display(){
      console.log(this.name + " → " + this.status + " → " + this.priority);

    }
}

let loginTest_ref = new TestCase("Login Test","PASS","P0");
let signupTest_ref = new TestCase("Signup Test","FAIL","P1");

loginTest_ref.display();
signupTest_ref.display();

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class TestCase { ... }
//    - The blueprint for a test case record.
//
//  constructor(name, status, priority) { ... }
//    - Takes THREE arguments and stores each on the new
//      object:
//        this.name     = name
//        this.status   = status
//        this.priority = priority
//    - Every TestCase object gets its OWN copies.
//
//  display() {
//      console.log(this.name + " → " + this.status + " → " +
//                  this.priority);
//  }
//    - A behaviour (method) that prints the three fields in
//      one line, joined with " → ".
//    - `this` inside the method refers to whichever object
//      calls it.
//
//  let loginTest_ref = new TestCase("Login Test","PASS","P0");
//  let signupTest_ref = new TestCase("Signup Test","FAIL","P1");
//    - Two test case objects with different data.
//
//  loginTest_ref.display();
//  signupTest_ref.display();
//    - Each object prints its OWN row.
//
//  Expected output:
//    Login Test → PASS → P0
//    Signup Test → FAIL → P1
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A TestCase object is like a TEST REPORT CARD. The
//  constructor fills in the card: name, status, priority.
//  display() is like showing the card to someone. Each test
//  case is its own card; the same display method reads
//  whichever card calls it (this).
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: build one more test case and display it
let paymentTest_ref = new TestCase("Payment Test", "PASS", "P0");
paymentTest_ref.display();
// -> Payment Test → PASS → P0

// Example 2: read the fields directly without display()
console.log(signupTest_ref.status);
// -> FAIL

// Example 3: change a field after creation (objects are
// mutable - you can update them)
loginTest_ref.status = "FAIL";
loginTest_ref.display();
// -> Login Test → FAIL → P0

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a method that returns a value instead of
// printing
class TestResult {
    constructor(name, passed) {
        this.name = name;
        this.passed = passed;
    }
    summary() {
        return this.name + " -> " + (this.passed ? "PASS" : "FAIL");
    }
}
const r1 = new TestResult("Login", true);
const r2 = new TestResult("Logout", false);
console.log(r1.summary());    // -> Login -> PASS
console.log(r2.summary());    // -> Logout -> FAIL

// Example 5: store test cases in an ARRAY and loop over
// them - the data-driven testing idea
let allTests = [
    new TestCase("API Test", "PASS", "P1"),
    new TestCase("UI Test", "FAIL", "P0")
];
for (let i = 0; i < allTests.length; i++) {
    allTests[i].display();
}
// -> API Test → PASS → P1
// -> UI Test → FAIL → P0

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: TestCase with an execution() method that
// SIMULATES running the test and updates the status - the
// bridge to real test frameworks
class ExecutableTest {
    constructor(name, priority) {
        this.name = name;
        this.priority = priority;
        this.status = "NOT_RUN";
    }
    run(passed) {
        this.status = passed ? "PASS" : "FAIL";
        console.log(this.name + " executed -> " + this.status);
    }
    report() {
        console.log(this.name + " | " + this.status + " | " + this.priority);
    }
}
const t1 = new ExecutableTest("Login Test", "P0");
const t2 = new ExecutableTest("Signup Test", "P1");
t1.run(true);   // -> Login Test executed -> PASS
t2.run(false);  // -> Signup Test executed -> FAIL
t1.report();    // -> Login Test | PASS | P0
t2.report();    // -> Signup Test | FAIL | P1

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting `this.` when storing fields.
//     Wrong:  constructor(name) { name = name; }
//             (parameter shadows itself; object gets nothing)
//     Right:  constructor(name) { this.name = name; }
//  MISTAKE 2: calling display without the object.
//     Wrong:  display();   // ReferenceError
//     Right:  loginTest_ref.display();
//  MISTAKE 3: passing the wrong number of arguments.
//     new TestCase("Login") leaves status/priority undefined
//     -> "Login → undefined → undefined"
//  MISTAKE 4: expecting objects to be immutable.
//     loginTest_ref.status = "FAIL" changes the object - use
//     private fields if you want protection.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * One class = one concept (TestCase describes a test).
//  * Set every field in the constructor (no undefined rows).
//  * Methods should either print OR return - be consistent.
//  * Store test data in arrays/objects and loop (data-driven
//    testing).
//  * Use clear names: name, status, priority - not x, y, z.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  | Concept         | JavaScript            | Java                    |
//  |-----------------|-----------------------|-------------------------|
//  | Class           | class TestCase {}     | public class TestCase   |
//  | Constructor     | constructor(n,s,p)    | TestCase(String n,...)  |
//  | Fields          | this.name = name      | private String name;    |
//  | Method          | display() {}          | void display() {}       |
//  | New object      | new TestCase(...)     | new TestCase(...)       |
//  | Typed params    | (dynamic)             | (String, String, String)|
//
//  Similarities: same class/new/method structure, same
//  this.name = name assignment.
//  Differences: Java declares fields with types; JS creates
//  them in the constructor. Java methods declare return
//  types; JS methods don't. Java is compiled; JS is
//  interpreted.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does the constructor do here?
//     A: Stores the name, status, and priority on each new
//        TestCase object.
//  Q2 (Beginner): What does display() print?
//     A: The object's own three fields joined with →.
//  Q3 (Intermediate): Why does display() use `this`?
//     A: this points to the object that called the method,
//        so each object prints its OWN data.
//  Q4 (Intermediate): What happens with
//     new TestCase("Login") only?
//     A: status and priority become undefined - the row
//        prints "Login → undefined → undefined".
//  Q5 (Senior SDET): How does a TestCase class map to real
//     automation?
//     A: Test frameworks model tests as objects: name,
//     status, priority, and run()/report() behaviour - the
//     same shape as TestNG @Test annotations and test
//     result objects.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a TestCase for "Cart Test" PASS P2 and
//       display it.
//    2. Print only the priority of signupTest_ref.
//    3. Change loginTest_ref.priority to "P1" and display.
//  2 MEDIUM:
//    4. Add a toLine() method that RETURNS the string instead
//       of printing, then log its result.
//    5. Build an array of 4 TestCases and loop-print them.
//  1 HARD:
//    6. Build an ExecutableTest-style runner that takes an
//       array of tests, runs each with a simulated result,
//       and prints a final count of PASS vs FAIL.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. loginTest_ref.status is: a) "PASS"  b) "FAIL"
//     c) undefined                                     -> a
//  2. display() prints: a) one field  b) three fields
//     joined with →  c) nothing                        -> b
//  3. `this` in display() refers to: a) the class
//     b) the object that called it  c) the file          -> b
//  4. new TestCase("Login") leaves status as: a) "PASS"
//     b) "FAIL"  c) undefined                           -> c
//  5. Objects created with new are: a) immutable
//     b) mutable (fields can change)  c) read-only       -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * TestNG/JUnit results: every test has name, status
//    (PASS/FAIL/SKIP), priority - TestCase mirrors this.
//  * Playwright: test results are objects with title,
//    status, duration - same modelling idea.
//  * Reporting: TestCase.display() is a mini report row.
//  * Data-driven tests: arrays of TestCase objects drive
//    loops (Example 5).
//  * Framework design: test classes wrap data + behaviour,
//    exactly like this chapter teaches.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * TestCase = name + status + priority (constructor sets
//    all three).
//  * display() prints one row per object via `this`.
//  * new TestCase(...) builds an independent object.
//  * Objects are mutable - fields can be updated.
//  * Missing arguments -> undefined fields.
//  * Arrays of objects = data-driven testing.
//  * Real use: test result modelling, reporting, runners.
// =============================================================
