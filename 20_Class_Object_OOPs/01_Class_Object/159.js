// =============================================================
//  TOPIC: CLASSES - CONSTRUCTOR WITH PARAMETERS (159.js)
//  A constructor is the "setup method" that runs when you
//  create an object with new. This one takes an argument
//  (assigned_name) and stores it in this.name, so every car
//  object remembers its own name.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Car{
    // constructor(){
    //  // Default Conscutor
    // }

    // Param
    constructor(assigned_name){
        this.name = assigned_name;
    }
}

let hyndai_i10 = new Car("i10");
console.log(hyndai_i10.name);

let hyndai_create = new Car("creta");
console.log(hyndai_create.name);



const a = new Car("i11");     // constructor runs → "i10"
const b = new Car("Nexon");

// class Bad { constructor(a) {} constructor(b) {} }

class Bike {}
new Bike();   // Bike {}  — works fine, just has nothing in it

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class Car { ... }
//    - The blueprint for car objects.
//
//  // constructor(){ // Default Conscutor }
//    - COMMENTED OUT. If present with NO parameters, it
//      would be the DEFAULT constructor (the teacher's
//      spelling "Conscutor" is preserved).
//
//  constructor(assigned_name) {
//      this.name = assigned_name;
//  }
//    - A PARAMETERIZED constructor - takes one argument.
//    - When new Car("i10") runs, JavaScript:
//        1. creates a fresh object,
//        2. calls this constructor with assigned_name = "i10",
//        3. `this.name = assigned_name` stores "i10" ON the
//           new object as its own `name` property.
//    - `this` = the object currently being built.
//
//  let hyndai_i10 = new Car("i10");
//  console.log(hyndai_i10.name);
//    - Creates the first car object and prints its name:
//      -> i10
//
//  let hyndai_create = new Car("creta");
//  console.log(hyndai_create.name);
//    - Second car, separate object, own name:
//      -> creta
//    - Note: the variable is named hyndai_create but the
//      value is "creta" - a naming mismatch in the original
//      code (preserved; the output is still creta).
//
//  const a = new Car("i11");   // constructor runs → "i10"
//  const b = new Car("Nexon");
//    - Two more objects. The comment "→ i10" is inaccurate -
//      the constructor actually stores "i11" for a. The
//      teacher's comment is preserved; the real behaviour
//      is explained here.
//    - a.name === "i11", b.name === "Nexon".
//
//  // class Bad { constructor(a) {} constructor(b) {} }
//    - COMMENTED OUT. Shows that a class CANNOT have two
//      constructors - JavaScript has no constructor
//      overloading (unlike Java). Uncommenting this would
//      throw SyntaxError: A class may only have one
//      constructor.
//
//  class Bike {}
//  new Bike();
//    - A class with NO constructor still works - JavaScript
//      supplies an implicit default constructor that takes
//      no arguments and does nothing.
//    - new Bike() creates an empty object; the object has no
//      name property (undefined).
//
//  Expected output:
//    i10
//    creta
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  The constructor is like a CAR FACTORY ORDER FORM.
//  When you order a car you write its name on the form:
//  new Car("i10") = "build me a car and write i10 on it".
//  The constructor's job is to take that paper and put the
//  name onto the actual car (this.name = assigned_name).
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: constructor stores one value
class Fruit {
    constructor(type) {
        this.type = type;
    }
}
const f1 = new Fruit("Apple");
console.log(f1.type);     // -> Apple

// Example 2: constructor stores TWO values
class Student {
    constructor(name, grade) {
        this.name = name;
        this.grade = grade;
    }
}
const s1 = new Student("Amit", "A");
console.log(s1.name + " got " + s1.grade);  // -> Amit got A

// Example 3: default constructor (no parameters)
class EmptyBox {
    constructor() {
        this.label = "no label";
    }
}
const eb = new EmptyBox();
console.log(eb.label);    // -> no label

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: constructor with a DEFAULT parameter value
class Config {
    constructor(env = "staging") {
        this.env = env;
    }
}
const c1 = new Config("prod");
const c2 = new Config();
console.log(c1.env);      // -> prod
console.log(c2.env);      // -> staging (default used)

// Example 5: constructor sets fields, methods use them
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    area() {
        return this.width * this.height;
    }
}
const rect = new Rectangle(4, 5);
console.log(rect.area()); // -> 20

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: constructor with VALIDATION - the pattern used
// in real frameworks to reject bad test data early
class TestEnv {
    constructor(name) {
        if (!name) {
            throw new Error("Environment name is required");
        }
        this.name = name;
    }
}
const env1 = new TestEnv("staging");
console.log(env1.name);   // -> staging
// const env2 = new TestEnv();  // would throw Error

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: TWO constructors in one class (overloading).
//     Wrong:  class Bad { constructor(a) {} constructor(b) {} }
//             -> SyntaxError: A class may only have one
//                constructor
//     Right:  one constructor; use default parameters or a
//             config object for optional values.
//  MISTAKE 2: forgetting `new` when calling the class.
//     Wrong:  Car("i10");   // TypeError
//     Right:  new Car("i10");
//  MISTAKE 3: expecting `new Bike()` to have a name.
//     Bike has no constructor that sets name, so
//     bike.name === undefined.
//  MISTAKE 4: using `this` inside the constructor without
//     `new` - this would be undefined (or global) instead of
//     the new object.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * ONE constructor per class (no overloading in JS).
//  * Use default parameter values for optional settings.
//  * Name constructor parameters clearly (assigned_name →
//    prefer `name` in real code).
//  * Set all fields in the constructor so objects are always
//    complete.
//  * Validate important input in the constructor (throw an
//    Error early instead of failing later).
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  | Concept           | JavaScript            | Java                     |
//  |-------------------|-----------------------|--------------------------|
//  | Constructor       | constructor(name) {}  | Car(String name) {}      |
//  | New object        | new Car("i10")        | new Car("i10")           |
//  | Set field         | this.name = name;     | this.name = name;        |
//  | Field declaration | (created on the fly)  | private String name;     |
//  | Overloading       | NOT allowed (1 only)  | ALLOWED (many)           |
//  | Default ctor      | implicit if absent    | implicit if absent       |
//
//  Similarities: same new keyword, same this.name = name
//  pattern, same idea of a default constructor.
//  Differences: Java supports constructor overloading;
//  JavaScript allows only ONE. Java fields must be declared
//  with types; JS fields are created dynamically.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is a constructor?
//     A: The special method that runs automatically when you
//        create an object with new - used to set up the
//        object.
//  Q2 (Beginner): What does this.name = assigned_name do?
//     A: Stores the parameter value on the new object as its
//        own `name` property.
//  Q3 (Intermediate): Can a class have two constructors?
//     A: No - JavaScript allows only one. Use default
//        parameter values instead of overloading.
//  Q4 (Intermediate): What happens if a class has no
//     constructor?
//     A: JavaScript adds an implicit default constructor that
//        does nothing, so new Bike() still works.
//  Q5 (Senior SDET): Why validate in the constructor?
//     A: Fail fast - a TestEnv without a name fails the
//        moment it is built, not deep inside a test, making
//        framework bugs easier to find.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a Phone class whose constructor stores brand,
//       and build two phones.
//    2. Create a Movie class with title and rating, print
//       both.
//    3. Create a class with a default constructor that sets
//       count = 0.
//  2 MEDIUM:
//    4. Create a User class that takes username and
//       role = "viewer" as a default; build a user without a
//       role and print the default.
//    5. Create a Temperature class with celsius and a
//       toFahrenheit() method.
//  1 HARD:
//    6. Create an Order class whose constructor validates
//       that total is a positive number (throw if not),
//       stores id and total, and has a describe() method.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. The constructor runs: a) when the class is defined
//     b) when new is used  c) never                     -> b
//  2. new Car("i10") stores: a) "i10" in this.name
//     b) "creta"  c) nothing                            -> a
//  3. A class may have: a) many constructors  b) one
//     constructor  c) zero always                       -> b
//  4. class Bike {} new Bike() works because: a) JS adds a
//     default constructor  b) Bike is special  c) it fails
//                                                       -> a
//  5. new Car("i11").name is: a) "i11"  b) "i10"
//     c) undefined                                      -> a
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Page Objects: constructor(page) stores the Playwright
//    page; methods use this.page.
//  * API clients: constructor(baseURL) stores the endpoint
//    (see 163_IQ.js).
//  * Test data: constructor sets the fields of a test
//    record (see 161_Real_Conss.js).
//  * Config: constructor(env) picks the right environment.
//  * Frameworks validate inputs in constructors so bad test
//    setup fails fast in CI.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * constructor(params) runs once per new - sets up the
//    object.
//  * this.name = assigned_name - store the argument on the
//    new object.
//  * Only ONE constructor per class (no overloading).
//  * No constructor -> implicit default (empty object).
//  * Default parameter values (env = "staging") replace
//    overloading.
//  * Validate in the constructor to fail fast.
//  * Output of this file: i10, creta.
//  * Real use: Page Objects, API clients, test records.
// =============================================================
