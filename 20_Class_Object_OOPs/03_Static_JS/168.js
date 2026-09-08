// =============================================================
//  TOPIC: CLASS FIELDS + MODULE VARIABLES (168.js)
//  A small but important lesson:
//    let a = 10;          module-level variable (outside)
//    b;                   class field (declared, no value yet)
//    constructor()        reads `a` (outside) and sets this.b
//  Shows that classes can see outer variables, and that a
//  class field `b` is an INSTANCE property (per object).
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

let a = 10;
class Car{
    b;
    constructor(){
        console.log(a);
        this.b = 10;
    }
}
let obj= new Car();

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  let a = 10;
//    - MODULE-LEVEL variable, declared BEFORE the class.
//    - Classes close over the surrounding scope, so the
//      constructor can read `a`.
//
//  class Car { b; ... }
//    - `b;` is a CLASS FIELD declaration.
//    - It creates an INSTANCE property `b` on every Car
//      object. Before the constructor runs, b is undefined.
//
//  constructor() {
//      console.log(a);    // prints the outer variable
//      this.b = 10;       // sets THIS object's b to 10
//  }
//    - Runs when new Car() is called:
//        -> prints 10
//        -> stores 10 in obj.b
//
//  let obj = new Car();
//    - ONE object -> constructor runs ONCE.
//
//  Expected output:
//    10
//    (obj.b is 10, but never printed in the original)
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  `a` is like a note pinned to the CLASSROOM WALL - every
//  student (object) can read it. `b` is like a page in each
//  student's OWN notebook - the constructor writes "10" on
//  it when the student arrives. The wall note stays the
//  same; each notebook is separate.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: class field with a DEFAULT value
class Gadget {
    brand = "Unknown";
    constructor(name) {
        this.name = name;
    }
}
const g1 = new Gadget("Phone");
console.log(g1.brand);    // -> Unknown (default field value)
console.log(g1.name);     // -> Phone

// Example 2: two objects have SEPARATE class fields
class Box {
    contents = [];
    add(item) {
        this.contents.push(item);
    }
}
const box1 = new Box();
const box2 = new Box();
box1.add("apple");
console.log(box1.contents);   // -> [ 'apple' ]
console.log(box2.contents);   // -> []  (box2 untouched)

// Example 3: module variable read by a method
let taxRate = 0.18;
class Price {
    constructor(amount) {
        this.amount = amount;
    }
    withTax() {
        return this.amount + (this.amount * taxRate);
    }
}
const price = new Price(100);
console.log(price.withTax());
// -> 118

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: class field + constructor override
class Sensor {
    status = "off";          // default
    constructor(initial) {
        if (initial) {
            this.status = initial;   // override
        }
    }
}
const s1 = new Sensor();
const s2 = new Sensor("on");
console.log(s1.status);    // -> off (default kept)
console.log(s2.status);    // -> on (overridden)

// Example 5: counting objects with an outer counter
let carCount = 0;
class FleetCar {
    constructor(model) {
        this.model = model;
        carCount++;         // reads/writes outer variable
    }
    static report() {
        return "Cars built: " + carCount;
    }
}
new FleetCar("i10");
new FleetCar("creta");
console.log(FleetCar.report());
// -> Cars built: 2

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: class fields with private + default + outer
// config - the real-world shape of a framework config class
let defaultEnv = "staging";
class TestConfig {
    env;                    // class field (undefined initially)
    #token = "none";        // private field with default
    constructor(env) {
        this.env = env || defaultEnv;   // fallback to outer
    }
    setToken(token) {
        this.#token = token;
    }
    getToken() {
        return this.#token;
    }
    describe() {
        return "env=" + this.env + " token=" + this.getToken();
    }
}
const cfg1 = new TestConfig("prod");
console.log(cfg1.describe());
// -> env=prod token=none
const cfg2 = new TestConfig();
console.log(cfg2.describe());
// -> env=staging token=none
cfg2.setToken("abc123");
console.log(cfg2.describe());
// -> env=staging token=abc123

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking `b;` is a static/class-level value.
//     b is an INSTANCE field - every object has its own b.
//  MISTAKE 2: forgetting the outer variable exists.
//     `a` is visible because of scope - not because Car
//     owns it. Change a and the constructor prints the new
//     value.
//  MISTAKE 3: declaring fields with let/const inside a class
//     body.
//     Wrong:  class X { let b; }   // SyntaxError
//     Right:  class X { b; }
//  MISTAKE 4: expecting obj.b before the constructor runs.
//     new Car() ALWAYS runs the constructor, so obj.b is 10
//     immediately after creation.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Declare class fields at the top of the class body for
//    readability (b; or b = default).
//  * Use defaults (env = "staging") instead of bare
//    declarations when a value is expected.
//  * Keep module-level variables minimal - they are shared
//    by everything in the file.
//  * Prefer static fields over outer variables for
//    class-related config.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  | Concept           | JavaScript            | Java                    |
//  |-------------------|-----------------------|-------------------------|
//  | Class field       | b;                    | private int b;          |
//  | Default value     | b = 10;               | private int b = 10;     |
//  | Outer variable    | let a = 10 (visible)  | (static/instance only)  |
//  | Instance access   | this.b                | this.b                 |
//  | Field declaration | in class body, no type| typed, required        |
//
//  Similarities: fields declared in the class body; this.b
//  to access; defaults can be set.
//  Differences: Java REQUIRES a type (int b); JS does not.
//  Java has no "module-level" variables - everything lives
//  in classes; JS files have top-level scope.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is `b;` inside the class?
//     A: A class field - an instance property that every Car
//        object gets (undefined until set).
//  Q2 (Beginner): What does the constructor print?
//     A: 10 - the module-level variable `a`.
//  Q3 (Intermediate): Why can the constructor see `a`?
//     A: Classes capture the surrounding scope - `a` is
//        visible because it is declared in the same file
//        before the class.
//  Q4 (Intermediate): Is b shared between objects?
//     A: No - b is an instance field; each object has its
//        own copy.
//  Q5 (Senior SDET): When would you use class fields with
//     defaults in automation?
//     A: Config objects with default values (env, timeout,
//        retries) that constructors can override per test
//        run - fail-fast setup without boilerplate.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a class with a field model = "unknown" and a
//       constructor that overrides it; print both cases.
//    2. Add console.log(obj.b) to see the value 10.
//    3. Create a class with a private field with a default.
//  2 MEDIUM:
//    4. Build a class whose constructor reads an outer
//       timeout variable and stores it in a class field.
//    5. Create a class with an array field and a method that
//       adds to it; prove two objects don't share it.
//  1 HARD:
//    6. Build a TestConfig-like class with env (default from
//       outer variable), timeout, retries, and a describe()
//       method; create two configs with different overrides.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. The constructor prints: a) 10  b) undefined  c) b  -> a
//  2. `b;` declares: a) a static field  b) an instance field
//     c) a module variable                               -> b
//  3. obj.b after new Car() is: a) undefined  b) 10
//     c) a                                               -> b
//  4. Classes can read `a` because: a) scope  b) export
//     c) it is static                                    -> a
//  5. Two Car objects have: a) one shared b  b) separate b
//     c) no b                                            -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Config objects: class fields with defaults (env,
//    timeout, retries) - constructors override per run.
//  * Test fixtures: outer variables hold shared setup used
//    by class constructors.
//  * Private fields with defaults protect tokens until set.
//  * Playwright: config classes drive browser, baseURL, and
//    retry settings across suites.
//  * The scope lesson matters: variables outside the class
//    are shared - use them deliberately.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Class field `b;` = instance property (undefined first).
//  * Outer `let a` is visible inside the class (scope).
//  * Constructor runs once per new: prints 10, sets this.b.
//  * Fields can have defaults (b = 10) or stay bare.
//  * Java requires types; JS does not.
//  * Output of this file: 10.
//  * Real use: config classes, defaults, shared setup.
// =============================================================
