// =============================================================
//  TOPIC: ENCAPSULATION - PRIVATE FIELDS (#) WITH GETTER AND
//  SETTER METHODS (170_Car.js)
//  Encapsulation = hide the data INSIDE the class (the engine)
//  and let the outside world read/change it ONLY through
//  methods (getEngine / setEngine).
//  Analogy: the engine is under the hood. You never touch it
//  directly - you read it from the dashboard (getter) and let
//  a mechanic change it (setter).
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Car {
        #engine; // #private
        constructor(name, engineName) {
        this.name = name;
        this.#engine = engineName;
    }
    getEngine() {
        return this.#engine;
    }
    setEngine(nameEngine) {
        this.#engine = nameEngine;
    }


}

let tesla = new Car("Tesla", "V8");
console.log(tesla.getEngine());
tesla.setEngine("V9");
console.log(tesla.getEngine());

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class Car { ... }
//    - A blueprint describing what every car object contains.
//
//  #engine; // #private
//    - A PRIVATE field (the # means "inside the class only").
//      The teacher's comment "#private" says the same thing.
//      It starts empty; the constructor fills it.
//
//  constructor(name, engineName) {
//      this.name = name;
//      this.#engine = engineName;
//  }
//    - Runs automatically when we write new Car(...).
//      this.name is a PUBLIC property (created on the spot -
//      no declaration needed in JS).
//      this.#engine stores the engine PRIVATELY.
//    - Note: the body is indented one level less than the
//      class fields - a formatting quirk of the teacher's
//      code, preserved here. It is still perfectly valid
//      JavaScript.
//
//  getEngine() {
//      return this.#engine;
//  }
//    - A GETTER method: the only safe way to READ the engine
//      from outside the class.
//
//  setEngine(nameEngine) {
//      this.#engine = nameEngine;
//  }
//    - A SETTER method: the only safe way to CHANGE the
//      engine from outside.
//    - The parameter is called nameEngine, which sounds like
//      "the NAME of the engine" - but it is actually stored
//      as the whole engine value (#engine). It works, but a
//      clearer name would be newEngine or engineName. Teacher
//      code preserved; just an observation for readability.
//
//  let tesla = new Car("Tesla", "V8");
//    - Creates one Car object:
//        tesla.name    -> "Tesla" (public)
//        tesla.#engine -> "V8"    (private)
//
//  console.log(tesla.getEngine());
//    - Calls the getter -> prints "V8".
//
//  tesla.setEngine("V9");
//    - Calls the setter -> #engine changes from "V8" to "V9".
//
//  console.log(tesla.getEngine());
//    - Calls the getter again -> prints "V9".
//
//  Expected output of the original program:
//    V8
//    V9
//  Note: tesla.name is public but never printed - the file
//  only shows the encapsulated (private) value.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  The engine is the car's secret heart. The driver is NOT
//  allowed to open the hood - that is the class's job.
//  The GETTER is the dashboard gauge: it tells you the engine
//  state without letting you touch it.
//  The SETTER is the mechanic's workshop: the only place where
//  the engine may be replaced.
//  Encapsulation = the class decides how the engine is read
//  and changed, so the engine can never end up in a broken
//  state by accident.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: private field + public getter - read-only view
class Fan {
    #speed;
    constructor(speed) {
        this.#speed = speed;
    }
    getSpeed() {
        return this.#speed;
    }
}
let fan = new Fan(3);
console.log(fan.getSpeed());   // -> 3
// fan.#speed = 5;             // SyntaxError - private!

// Example 2: getter + setter pair - read and replace the
// battery, with a log message inside the setter
class ElectricCar {
    #battery;
    constructor(battery) {
        this.#battery = battery;
    }
    getBattery() {
        return this.#battery;
    }
    setBattery(newBattery) {
        this.#battery = newBattery;
        console.log("Battery updated to " + newBattery + "%");
    }
}
let ev = new ElectricCar(80);
console.log(ev.getBattery());      // -> 80
ev.setBattery(95);                 // -> Battery updated to 95%
console.log(ev.getBattery());      // -> 95

// Example 3: private data used for a check - the code (PIN)
// never leaves the class
class Garage {
    #code;
    constructor(code) {
        this.#code = code;
    }
    open(guess) {
        return guess === this.#code;
    }
}
let g = new Garage(1234);
console.log(g.open(1234));         // -> true
console.log(g.open(9999));         // -> false
// console.log(g.#code);           // SyntaxError - private

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: setter with VALIDATION - unknown engines are
// rejected and the old engine stays untouched
class Truck {
    #engine;
    constructor(engine) {
        this.#engine = engine;
    }
    getEngine() {
        return this.#engine;
    }
    setEngine(newEngine) {
        const allowed = ["V8", "V9", "Electric"];
        if (!allowed.includes(newEngine)) {
            console.log("Unknown engine: " + newEngine + " - rejected");
            return;                    // keep the old engine
        }
        this.#engine = newEngine;
        console.log("Engine set to " + newEngine);
    }
}
let truck = new Truck("V8");
console.log(truck.getEngine());      // -> V8
truck.setEngine("Turbo");            // -> Unknown engine: Turbo - rejected
console.log(truck.getEngine());      // -> V8 (unchanged)
truck.setEngine("Electric");         // -> Engine set to Electric
console.log(truck.getEngine());      // -> Electric

// Example 5: NO setter at all - the odometer can only be
// changed by driving (least privilege: read-only from outside)
class FleetCar {
    #odometer;
    constructor(km) {
        this.#odometer = km;
    }
    drive(km) {
        if (km < 0) {
            console.log("Distance cannot be negative");
            return;
        }
        this.#odometer = this.#odometer + km;
    }
    getOdometer() {
        return this.#odometer;
    }
}
let fleet = new FleetCar(100);
fleet.drive(50);
console.log(fleet.getOdometer());    // -> 150
fleet.drive(-10);                    // -> Distance cannot be negative
console.log(fleet.getOdometer());    // -> 150 (unchanged)

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: SDET-flavored class - a Browser whose #engine
// (chromium / firefox / webkit) is private and can only be
// changed through launch(), which validates the engine name -
// the same idea as Playwright picking a browser engine
class Browser {
    #engine;
    #headless;
    constructor(engine, headless) {
        this.#engine = engine;
        this.#headless = headless;
    }
    launch(newEngine) {
        const supported = ["chromium", "firefox", "webkit"];
        if (!supported.includes(newEngine)) {
            console.log("Unsupported engine: " + newEngine);
            return;                    // engine stays unchanged
        }
        this.#engine = newEngine;
        this.#headless = true;
        console.log("Launching " + this.#engine + (this.#headless ? " (headless)" : ""));
    }
    getEngine() {
        return this.#engine;
    }
    isHeadless() {
        return this.#headless;
    }
}
let b = new Browser("chromium", false);
console.log(b.getEngine());          // -> chromium
b.launch("webkit");                  // -> Launching webkit (headless)
console.log(b.getEngine());          // -> webkit
b.launch("safari");                  // -> Unsupported engine: safari
console.log(b.getEngine());          // -> webkit (still unchanged)
console.log(b.isHeadless());         // -> true
// console.log(b.#engine);           // SyntaxError - private

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: reading tesla.#engine outside the class.
//     Wrong:  console.log(tesla.#engine);   // SyntaxError
//     Right:  console.log(tesla.getEngine());
//  MISTAKE 2: calling the getter without parentheses.
//     Wrong:  tesla.getEngine      // undefined (the method
//             itself, not its result)
//     Right:  tesla.getEngine()
//  MISTAKE 3: forgetting to DECLARE the # field.
//     Wrong:  class Car { constructor(e){ this.#engine = e } }
//             // SyntaxError: #engine must be declared first
//     Right:  class Car { #engine; constructor(e){ ... } }
//  MISTAKE 4: expecting tesla.engine (no #) to work.
//     Wrong:  console.log(tesla.engine)   // undefined
//     Right:  the field is #engine - private, reach it with
//             the getter.
//  MISTAKE 5: a setter that accepts ANY value without checks.
//     If setEngine("") is allowed, the car ends up with an
//     empty engine. Validate inside the setter (see Example
//     4) before storing.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Mark anything that must not be freely overwritten as #
//    (engine, token, secret, internal state).
//  * Always pair a private field with the methods the outside
//    world actually needs - no more, no less.
//  * Validate new values inside the setter BEFORE storing.
//  * Use descriptive parameter names (newEngine, not
//    nameEngine) so the setter's purpose is obvious.
//  * Modern JavaScript also supports real accessors:
//        get engine() { return this.#engine; }
//        set engine(v) { this.#engine = v; }
//    which lets callers write tesla.engine like a plain
//    property - same encapsulation, different syntax.
//  * # is enforced privacy (good), not real security - never
//    store true production secrets in client-side code.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  # is JavaScript's version of Java's `private` keyword.
//
//  | Concept        | JavaScript              | Java                          |
//  |----------------|-------------------------|-------------------------------|
//  | Private field  | #engine                 | private String engine;        |
//  | Public field   | this.name (no type)     | public String name;           |
//  | Getter         | getEngine() { ... }     | public String getEngine()     |
//  | Setter         | setEngine(v) { ... }    | public void setEngine(String) |
//  | Outside access | SyntaxError (parse)     | compile error                 |
//
//  Similarities: both hide the field, both use the
//  getX()/setX() convention, both access private data only
//  inside the class.
//  Differences: Java needs the `private` keyword plus a type
//  (String); JS uses # with no type. Java catches the mistake
//  at COMPILE time; JS throws when the file is LOADED. A Java
//  setter only accepts the declared type; a JS setter accepts
//  anything, so JS needs manual validation.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): Why is #engine called "private"?
//     A: Only code inside the Car class can read or change
//        it. Outside code gets a SyntaxError.
//  Q2 (Beginner): What does getEngine() return?
//     A: The value stored in #engine - first "V8", then "V9"
//        after the setter runs.
//  Q3 (Intermediate): Why use methods instead of public
//     fields?
//     A: Methods are controlled access - they can validate,
//        log, or refuse changes. A public field can be
//        overwritten by anyone at any time.
//  Q4 (Intermediate): Is _engine (underscore) the same as
//     #engine?
//     A: No. _ is only a naming convention other developers
//        choose to respect. # is enforced by the JavaScript
//        engine itself.
//  Q5 (Senior SDET): How does this class relate to Playwright
//     browser management?
//     A: Playwright supports fixed engines (chromium, firefox,
//        webkit). A config class with a private engine field
//        + a validated setter prevents tests from launching
//        unsupported or misspelled browsers - the same guard
//        the Truck and Browser examples show.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a Bike class with private #gearCount, a
//       getGear() and setGear(newGear), then print before and
//       after.
//    2. Copy Example 1 (Fan) and add a setSpeed() that also
//       prints "Speed changed".
//    3. In a scratch file write console.log(tesla.#engine)
//       and run it - read the SyntaxError message.
//  2 MEDIUM:
//    4. Build a SpeedLimiter class: private #speed, setSpeed()
//       refuses values above 120 and below 0.
//    5. Build a read-only Odometer class with NO setter (like
//       FleetCar) and prove the odometer can only change
//       through drive().
//  1 HARD:
//    6. Build a CarServiceCenter class: private #cars array,
//       a register(car) method, and a listCars() method that
//       returns a COPY of the array so callers cannot mutate
//       the internal list.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. tesla.getEngine() first prints:
//     a) Tesla   b) V8   c) V9                         -> b
//  2. After tesla.setEngine("V9"), getEngine() prints:
//     a) V8   b) V9   c) Tesla                         -> b
//  3. tesla.#engine from outside causes:
//     a) undefined   b) SyntaxError   c) null          -> b
//  4. this.name in the constructor is:
//     a) private   b) public   c) static               -> b
//  5. The best name for the setter's parameter would be:
//     a) nameEngine   b) newEngine   c) engine2        -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: browser "engines" are a real concept
//    (chromium / firefox / webkit). Encapsulating the engine
//    choice behind a validated setter mirrors how a framework
//    should restrict which browser a test may launch.
//  * Page Objects (Playwright/Cypress/Selenium): locators and
//    internal page state live in # fields; tests only call
//    public methods - the page's private details cannot be
//    misused by a test.
//  * Test configuration: private fields + getters keep
//    baseURL, credentials and capabilities consistent and
//    read-only for tests.
//  * WebDriver capabilities: the browserName capability is
//    exactly an "engine" value that should be validated, the
//    same way Truck.setEngine() validates its list.
//  * API clients: private #token / #baseUrl, exposed only
//    through getters so secrets never reach logs.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Encapsulation = private data + public methods.
//  * #engine = private (inside the class only); this.name =
//    public (created on assignment).
//  * getEngine() = read; setEngine() = change. Outside code
//    has no other way in.
//  * The teacher's setEngine(nameEngine) parameter name is
//    misleading - the value is the engine itself, not its
//    name. Works fine; newEngine would read better.
//  * A setter can validate and reject bad values.
//  * A field with NO setter is read-only from outside
//    (odometer example).
//  * tesla.#engine outside the class = SyntaxError.
//  * Original file output: V8, then V9.
//  * Real use: browser engine config, page objects, tokens -
//    hide internals, expose safe methods.
// =============================================================
