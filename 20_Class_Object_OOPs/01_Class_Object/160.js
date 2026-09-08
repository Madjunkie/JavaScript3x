// =============================================================
//  TOPIC: CLASSES - CONSTRUCTOR SIDE EFFECTS (160.js)
//  The constructor can do more than store values - it can
//  RUN CODE. Here it prints a message every time an object
//  is created. This teaches that `new` triggers the
//  constructor body immediately.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Car{
    

    // initial Setup
    constructor(){
        console.log("Hi,Object is created");
    }
    
    // Attibute



    // Behaviour
}

obj_Ref = new Car();

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class Car { ... }
//    - The blueprint.
//
//  // initial Setup
//  constructor() {
//      console.log("Hi,Object is created");
//  }
//    - The constructor takes NO parameters here.
//    - Its only job: print "Hi,Object is created".
//    - This runs EVERY time `new Car()` is called - it is a
//      SIDE EFFECT (the constructor does something visible).
//    - In real code this pattern is used for setup logging:
//      "Browser launched", "Test started", etc.
//
//  // Attibute ...  // Behaviour
//    - Empty placeholder sections (teacher's structure).
//      The teacher's spelling "Attibute" is preserved.
//
//  obj_Ref = new Car();
//    - Creates ONE Car object - so the constructor runs
//      ONCE and prints the message once.
//    - NOTE: obj_Ref is NOT declared with let/const/var.
//      In non-strict mode JavaScript creates a GLOBAL
//      variable; in strict mode (modules) this would throw
//      ReferenceError. Since this file runs as a plain
//      script (not a module), it works and creates a global.
//      Best practice: always use const/let.
//
//  Expected output:
//    Hi,Object is created
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  Think of the constructor as the FACTORY'S ANNOUNCEMENT
//  BELL. Every time a new car rolls off the line, the bell
//  rings: "Hi,Object is created". Build 3 cars -> bell
//  rings 3 times. The constructor code runs once per `new`.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: constructor that counts how many objects exist
class Widget {
    constructor() {
        console.log("A widget was built");
    }
}
const w1 = new Widget();   // -> A widget was built
const w2 = new Widget();   // -> A widget was built

// Example 2: constructor that prints the argument
class Greeting {
    constructor(name) {
        console.log("Building greeting for " + name);
        this.name = name;
    }
}
const gr = new Greeting("Pramod");   // -> Building greeting for Pramod

// Example 3: constructor that sets up a default value
class Timer {
    constructor() {
        this.seconds = 0;
        console.log("Timer ready");
    }
}
const t = new Timer();      // -> Timer ready
console.log(t.seconds);     // -> 0

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: side effect + stored field together
class Logger {
    constructor(prefix) {
        this.prefix = prefix;
        console.log("[SETUP] logger with prefix: " + prefix);
    }
    log(msg) {
        console.log(this.prefix + msg);
    }
}
const logger = new Logger("[TEST] ");
// -> [SETUP] logger with prefix: [TEST]
logger.log("login started");
// -> [TEST] login started

// Example 5: constructor with a guard (fail-fast setup)
class Env {
    constructor(name) {
        if (!name) {
            throw new Error("Env name missing");
        }
        this.name = name;
        console.log("Env ready: " + name);
    }
}
const e = new Env("staging");   // -> Env ready: staging

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: constructor that wires up a "real" object -
// a mini API client that logs its own creation (the pattern
// used by framework setup code)
class APIClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
        console.log("[API] client created for " + baseURL);
    }
    get(path) {
        return this.baseURL + path;
    }
}
const api = new APIClient("https://api.vwo.com");
// -> [API] client created for https://api.vwo.com
console.log(api.get("/users"));
// -> https://api.vwo.com/users

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting let/const (like obj_Ref).
//     Wrong:  obj_Ref = new Car();   // creates a global
//     Right:  const obj_Ref = new Car();
//  MISTAKE 2: expecting the constructor to run without new.
//     Car() -> TypeError: Class constructor Car cannot be
//     invoked without 'new'.
//  MISTAKE 3: thinking the message prints once per class.
//     It prints once per `new` call - 2 objects = 2 prints.
//  MISTAKE 4: putting heavy work in the constructor.
//     Slow constructors slow down every object creation -
//     keep setup minimal.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Declare object references with const (avoid globals).
//  * Keep constructors light - store data, do minimal setup.
//  * Logging in a constructor is fine for setup traces but
//    avoid surprises; prefer explicit init() in big systems.
//  * Validate required input in the constructor (fail fast).
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  | Concept         | JavaScript            | Java                     |
//  |-----------------|-----------------------|--------------------------|
//  | Constructor     | constructor() { log } | Car() { print }          |
//  | Runs on new     | new Car()             | new Car()                |
//  | Setup log       | console.log(...)      | System.out.println(...)  |
//  | Default field   | this.x = 0;           | this.x = 0;              |
//  | Implicit global | possible (sloppy)     | not possible            |
//
//  Similarities: constructor runs on new in both; both can
//  print/log during setup.
//  Differences: Java requires declared fields; JS creates
//  them dynamically. Java is always strict; JS scripts may
//  silently create globals without let/const.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): When does the constructor run?
//     A: Exactly once per `new` call, when the object is
//        created.
//  Q2 (Beginner): What does this constructor print?
//     A: "Hi,Object is created" - every time new Car() runs.
//  Q3 (Intermediate): What is wrong with obj_Ref?
//     A: It is not declared with let/const, so it becomes a
//        global variable (in sloppy mode) - bad practice.
//  Q4 (Intermediate): Can a constructor do anything besides
//     setting fields?
//     A: Yes - any code can run: logging, validation,
//        counting, wiring dependencies.
//  Q5 (Senior SDET): Why log object creation in frameworks?
//     A: Setup traces show exactly which page objects,
//        clients, and environments were created in a run -
//        invaluable when debugging CI failures.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a class that logs "Object made" in the
//       constructor and build one object.
//    2. Create a class whose constructor stores a message
//       and prints it.
//    3. Create two objects of the same class and count how
//       many times the message appears.
//  2 MEDIUM:
//    4. Create a Session class whose constructor prints
//       "[SESSION] started" and stores an id.
//    5. Create a class that validates a non-empty name and
//       throws otherwise.
//  1 HARD:
//    6. Create a TestSuite class whose constructor takes a
//       name, logs "[SUITE] <name>", and counts total
//       objects created via a static counter - print the
//       counter after building 3 suites.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. The constructor runs: a) once per new  b) once per
//     file  c) never                                     -> a
//  2. This file prints: a) nothing  b) Hi,Object is created
//     c) Car created                                     -> b
//  3. obj_Ref is: a) a global (sloppy mode)  b) a const
//     c) a parameter                                    -> a
//  4. Two new Car() calls print the message: a) once
//     b) twice  c) zero times                           -> b
//  5. Constructors can: a) only set fields  b) run any code
//     c) return values freely                           -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright fixtures: constructors/initializers log when
//    the browser context is created.
//  * Page Objects: constructor(page) stores the page and may
//    log "LoginPage ready".
//  * API clients: constructor logs the base URL being used.
//  * Test setup traces: knowing WHEN objects were built
//    helps order-dependent debugging.
//  * Fail-fast validation in constructors catches bad
//    framework config early.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Constructor = setup code that runs on every `new`.
//  * Side effects (console.log) run once per object.
//  * Always use const/let for object references.
//  * Keep constructors light; validate input; log setup.
//  * Output of this file: Hi,Object is created.
//  * Real use: setup traces, fail-fast validation, page
//    objects, API clients.
// =============================================================
