// =============================================================
//  TOPIC: MIXINS - THE MULTIPLE-INHERITANCE WORKAROUND
//  (179.js)
//  JavaScript forbids `extends F1, F2`. The MIXIN pattern
//  achieves the same GOAL legally:
//    * LoggerMixin adds a log() capability.
//    * ScreenshotMixin adds a takeScreenshot() capability.
//    * SmartTest wraps BOTH around TestCase:
//        ScreenshotMixin(LoggerMixin(TestCase))
//  So one class gets the base behaviour PLUS both extra
//  capabilities - without true multiple inheritance.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

// Mixin concept can help you to perform the multiple inheritance. 

// Mixin 1: Adds logging ability

// Mixin 1: Adds logging ability
let LoggerMixin = function (Base) {
    return class extends Base {
        log(msg) {
            console.log("[Log] " + msg);
        }
    }
}

let ScreenshotMixin = function (Base) {
    return class extends Base {
        takeScreenshot() {
            console.log("[SCREENSHOT] captured");
        }
    };
};

// Base class
class TestCase {
    constructor(name) {
        this.name = name;
    }

    run() {
        console.log("Running: " + this.name);
    }
}

// Apply BOTH mixins
class SmartTest extends ScreenshotMixin(LoggerMixin(TestCase)) {
    constructor(name) {
        super(name);
    }
}

let t = new SmartTest("Login Flow");
t.run();
t.log("Test started");
t.takeScreenshot();

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  // Mixin concept can help you to perform the multiple
//  // inheritance.
//    - The teacher's thesis: mixins give the effect of
//      multiple inheritance. (The header line repeats twice
//      in the original file - preserved verbatim.)
//
//  let LoggerMixin = function (Base) {
//      return class extends Base {
//          log(msg) {
//              console.log("[Log] " + msg);
//          }
//      }
//  }
//    - Mixin #1: a FUNCTION that takes a class (Base) and
//      RETURNS a new class extending it, adding log(msg).
//    - Note the mixin is stored in a variable (let), not
//      declared with `class` - it is a class FACTORY.
//
//  let ScreenshotMixin = function (Base) {
//      return class extends Base {
//          takeScreenshot() { ... }
//      };
//  };
//    - Mixin #2: same shape - takes a class, returns an
//      extended class with takeScreenshot().
//
//  class TestCase { constructor(name) {...} run() {...} }
//    - The BASE class: a test with a name and a run().
//
//  class SmartTest extends ScreenshotMixin(LoggerMixin(TestCase))
//    - THE MIXIN APPLICATION. Read it inside-out:
//        1. LoggerMixin(TestCase)
//           -> a class = TestCase + log()
//        2. ScreenshotMixin(that class)
//           -> a class = TestCase + log() + takeScreenshot()
//        3. SmartTest extends that final class.
//      SmartTest therefore inherits: constructor/name, run(),
//      log(), takeScreenshot() - four capabilities.
//
//  constructor(name) { super(name); }
//    - Passes the name up the mixin chain to TestCase.
//
//  let t = new SmartTest("Login Flow");
//    - One SmartTest object named "Login Flow".
//
//  t.run();                 -> Running: Login Flow
//  t.log("Test started");   -> [Log] Test started
//  t.takeScreenshot();      -> [SCREENSHOT] captured
//
//  Expected output:
//    Running: Login Flow
//    [Log] Test started
//    [SCREENSHOT] captured
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  You cannot have two fathers - but you CAN go to two extra
//  classes after school: swimming on Monday, drawing on
//  Tuesday. You come home with BOTH skills.
//  A mixin is one extra class. LoggerMixin teaches logging;
//  ScreenshotMixin teaches screenshots. SmartTest attends
//  both "after-school classes" by wrapping them around its
//  real parent (TestCase):
//      SmartTest = TestCase + logging skill + screenshot skill
//  Multiple inheritance is banned; mixins are the legal way
//  to collect several capabilities.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: ONE mixin - add a single capability
let GreetMixin = function (Base) {
    return class extends Base {
        greet() {
            console.log("Hello from mixin!");
        }
    };
};
class Robot {
}
class FriendlyRobot extends GreetMixin(Robot) {
}
new FriendlyRobot().greet();      // -> Hello from mixin!

// Example 2: mixins need a base with a constructor - pass
// the name through super
let StampMixin = function (Base) {
    return class extends Base {
        stamp() {
            console.log("STAMPED: " + this.name);
        }
    };
};
class Document {
    constructor(name) {
        this.name = name;
    }
}
class Contract extends StampMixin(Document) {
    constructor(name) {
        super(name);
    }
}
const c = new Contract("NDA");
c.stamp();                        // -> STAMPED: NDA

// Example 3: TWO mixins on one base - the 179.js pattern in
// miniature
let FlyMixin = function (Base) {
    return class extends Base {
        fly() {
            console.log("Flying...");
        }
    };
};
let SwimMixin = function (Base) {
    return class extends Base {
        swim() {
            console.log("Swimming...");
        }
    };
};
class Animal {
}
class Duck extends SwimMixin(FlyMixin(Animal)) {
}
const duck = new Duck();
duck.fly();                       // -> Flying...
duck.swim();                      // -> Swimming...

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a mixin that OVERRIDES a base method AND calls
// the original via super - capabilities can enhance, not
// only add
let LoggingMixin = function (Base) {
    return class extends Base {
        run() {
            console.log("[Log] run() started");
            super.run();          // call the ORIGINAL run
            console.log("[Log] run() finished");
        }
    };
};
class PlainTest {
    run() {
        console.log("Test is running");
    }
}
class LoggedTest extends LoggingMixin(PlainTest) {
}
new LoggedTest().run();
// -> [Log] run() started
// -> Test is running
// -> [Log] run() finished

// Example 5: instanceof still works through the whole chain
class Base {
}
let M1 = function (B) {
    return class extends B {
    };
};
let M2 = function (B) {
    return class extends B {
    };
};
class Child extends M2(M1(Base)) {
}
const obj = new Child();
console.log(obj instanceof Child);   // -> true
console.log(obj instanceof Base);    // -> true (whole chain)

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: the full SDET mixin toolkit - a test class that
// gets logging, screenshots AND retries from three reusable
// mixins, without touching TestCase
let RetryMixin = function (Base) {
    return class extends Base {
        runWithRetry(times) {
            for (let i = 1; i <= times; i++) {
                console.log("[RETRY] attempt " + i + " of " + times);
                try {
                    super.run();
                    console.log("[RETRY] passed on attempt " + i);
                    return;       // success - stop retrying
                } catch (err) {
                    console.log("[RETRY] failed: " + err.message);
                }
            }
            throw new Error("All " + times + " attempts failed");
        }
    };
};
class APITest {
    constructor(name) {
        this.name = name;
    }
    run() {
        if (this.name === "Flaky API") {
            throw new Error("timeout");
        }
        console.log("Running: " + this.name);
    }
}
class ResilientAPITest extends RetryMixin(APITest) {
    constructor(name) {
        super(name);
    }
}
const stable = new ResilientAPITest("Login API");
stable.runWithRetry(2);
// -> [RETRY] attempt 1 of 2
// -> Running: Login API
// -> [RETRY] passed on attempt 1
const flaky = new ResilientAPITest("Flaky API");
try {
    flaky.runWithRetry(3);
} catch (err) {
    console.log("Caught: " + err.message);   // expected final throw
}
// -> [RETRY] attempt 1 of 3
// -> [RETRY] failed: timeout
// -> [RETRY] attempt 2 of 3
// -> [RETRY] failed: timeout
// -> [RETRY] attempt 3 of 3
// -> [RETRY] failed: timeout
// -> Caught: All 3 attempts failed
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting the mixin must RETURN the new class.
//     Wrong:  let M = function (Base) {
//                 class X extends Base { log() {...} }
//             }                     // returns undefined!
//     Right:  let M = function (Base) {
//                 return class extends Base { log() {...} }
//             }
//     extends undefined -> TypeError: Class extends value
//     undefined is not a constructor.
//  MISTAKE 2: writing mixins as plain objects and expecting
//     `extends` to accept them.
//     extends needs a CLASS (or constructor function).
//     Mixins must be functions that RECEIVE a class and
//     RETURN a class.
//  MISTAKE 3: applying mixins in the wrong order when both
//     add the same method.
//     ScreenshotMixin(LoggerMixin(TestCase)): the OUTER
//     mixin (Screenshot) wins for methods both define.
//     Order matters - read the wrapping inside-out.
//  MISTAKE 4: forgetting super(name) in the child
//     constructor when the base constructor needs the name.
//     Without it: ReferenceError - must call super before
//     using this.
//  MISTAKE 5: thinking a mixin equals true multiple
//     inheritance.
//     It is a composition TECHNIQUE - one base class wrapped
//     by capability layers. There is still exactly one
//     inheritance chain.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Keep each mixin SMALL - ONE capability per mixin
//    (logging, screenshots, retries).
//  * Name mixins clearly (LoggerMixin, ScreenshotMixin) so
//    readers see the capability.
//  * Always `return class extends Base {...}` from the mixin
//    function.
//  * Read composed extends inside-out:
//    ScreenshotMixin(LoggerMixin(TestCase)).
//  * Keep the BASE class free of cross-cutting concerns;
//    attach them per suite via mixins.
//  * Use super.method() inside a mixin to enhance the
//    original behaviour (Example 4) instead of replacing it.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Mixins play the role Java gives to interfaces.
//
//  | Concept           | JavaScript          | Java                    |
//  |-------------------|---------------------|-------------------------|
//  | Extra behaviour   | Mixin(Base)         | interface               |
//  | Apply several     | M2(M1(Base))        | class X implements A, B |
//  | Contract enforced | no                  | compiler                |
//  | Method bodies     | yes (in mixin)      | default/abstract        |
//  | Inheritance       | single class chain  | single class chain      |
//
//  Similarities: both let one class gain behaviour from
//  several sources; both keep class inheritance single.
//  Differences: Java's interface is a TYPE with contracts
//  the compiler enforces (class X implements A, B). JS has
//  no interface keyword; mixins are runtime functions that
//  build classes, with no compile-time guarantee. Java can
//  use default methods in interfaces; JS mixins always carry
//  real implementations. Java checks conformance at compile
//  time; JS only fails at runtime if a method is missing.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is a mixin?
//     A: A function that takes a class and returns a NEW
//        class extending it with one extra capability.
//  Q2 (Beginner): How does SmartTest get both log() and
//     takeScreenshot()?
//     A: By extending ScreenshotMixin(LoggerMixin(TestCase)) -
//        the two mixins are wrapped around TestCase.
//  Q3 (Intermediate): Why are mixins needed at all?
//     A: JavaScript forbids multiple inheritance (extends
//        F1, F2). Mixins attach several capabilities to one
//        class legally.
//  Q4 (Intermediate): What does super(name) do in SmartTest's
//     constructor?
//     A: It passes the name through the mixin chain up to
//        TestCase's constructor.
//  Q5 (Senior SDET): Where do mixins shine in automation
//     frameworks?
//     A: Cross-cutting capabilities - logging, screenshots,
//        retries, video - become reusable mixins applied to
//        any base test class. Suites pick the capabilities
//        they need; the base class stays clean and each
//        mixin stays independently testable. That is the
//        composition-over-inheritance principle in action.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's exact output before running it.
//    2. Add a VideoMixin (captures "[VIDEO] recording") and
//       apply it so SmartTest also records video.
//    3. Swap the mixin order (LoggerMixin(ScreenshotMixin(
//       TestCase))) and confirm the output still works.
//  2 MEDIUM:
//    4. Write a TimeMixin that overrides run() to log the
//       duration around super.run() (Example 4 style).
//    5. Build a ReporterMixin adding report(status) and apply
//       it together with LoggerMixin to a base test.
//  1 HARD:
//    6. Build a RetryMixin (Example 6) AND a ScreenshotMixin,
//       then compose a FlakyUITest that retries and captures
//       a screenshot on failure - verify both capabilities
//       work together.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. LoggerMixin is a:
//     a) class   b) function returning a class   c) object -> b
//  2. SmartTest extends:
//     a) TestCase only   b) ScreenshotMixin(LoggerMixin(
//     TestCase))   c) LoggerMixin only                     -> b
//  3. t.log("Test started") prints:
//     a) Test started   b) [Log] Test started
//     c) [SCREENSHOT] captured                             -> b
//  4. The output lines appear in the order:
//     a) run, log, screenshot   b) log, run, screenshot
//     c) screenshot, log, run                              -> a
//  5. Mixins exist because JavaScript:
//     a) supports multiple inheritance   b) forbids multiple
//     inheritance   c) has no inheritance                  -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Cross-cutting test capabilities: logging, screenshots,
//    video and retries as mixins - apply per suite.
//  * Playwright/Cypress: custom fixtures and helper classes
//    frequently use the wrap-and-extend pattern to add
//    tracing or network mocking to a base test.
//  * Framework design: mixins keep the TestCase hierarchy
//    shallow while every suite composes exactly the
//    capabilities it needs.
//  * Retry logic (Example 6): a RetryMixin around flaky API
//    tests is a real, production-shaped use.
//  * Team scalability: a new capability = one new mixin file
//    + one-line composition - no changes to existing tests.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Mixin = function(Base) { return class extends Base
//    {...} } - one capability per mixin.
//  * Apply by wrapping: class SmartTest extends
//    ScreenshotMixin(LoggerMixin(TestCase)).
//  * Read inside-out: TestCase first, then Logger, then
//    Screenshot.
//  * super(name) passes arguments up the mixin chain.
//  * Mixins give the EFFECT of multiple inheritance, which
//    JS forbids.
//  * Order matters when two mixins define the same method -
//    the OUTER one wins.
//  * A mixin that forgets `return` breaks with "Class extends
//    value undefined".
//  * Original output: Running: Login Flow / [Log] Test
//    started / [SCREENSHOT] captured.
//  * Real use: logging/screenshot/retry capabilities on base
//    test classes (Java analogue: interfaces).
// =============================================================
