// =============================================================
//  TOPIC: CLASS BASICS - PARAMETERIZED CONSTRUCTOR (206)
//  A class is a BLUEPRINT for objects. The CONSTRUCTOR is the
//  special method that runs when you create an object with
//  `new`; a PARAMETERIZED constructor receives values and
//  stores them on the object.
//  Here Car takes an assigned_name, stores it as this.name,
//  and provides an empty eat() method. Two car objects are
//  created: hyundai_i10 and hyundai_creta.
//  (This is a plain JavaScript file - the last file of the
//   chapter before TypeScript takes over.)
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Car {
    // Parameterized Constructor
    constructor(assigned_name) {
        this.name = assigned_name;
    }

    eat(){}
}

let hyundai_i10 = new Car("i10");
console.log(hyundai_i10.name);
hyundai_i10.eat();  

let hyundai_creta = new Car("creta");
console.log(hyundai_creta.name);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class Car { ... }
//    - Declares a Car blueprint. Objects made from it will
//      each carry their own name and share the eat() method.
//
//  // Parameterized Constructor
//    - The teacher's note: this constructor takes an ARGUMENT
//      (unlike a default constructor which takes none).
//
//  constructor(assigned_name) {
//      this.name = assigned_name;
//  }
//    - The constructor RUNS AUTOMATICALLY on `new Car(...)`.
//    - assigned_name is the incoming value ("i10", "creta").
//    - this refers to the NEW object being created; this.name
//      = assigned_name stores the value on THAT object.
//    - In plain JavaScript there is NO field declaration - the
//      property is simply created when assigned (TypeScript
//      would require `name;` declared first - see Section 5).
//
//  eat(){}
//    - An EMPTY method. It exists but does nothing.
//    - (A car does not eat - this looks like a leftover from
//      an Animal-style example. It is harmless; calling it
//      prints nothing. The teacher's example is preserved, and
//      better car methods are shown below.)
//
//  let hyundai_i10 = new Car("i10");
//    - Creates ONE Car object. The constructor runs with
//      assigned_name = "i10" -> this.name = "i10".
//
//  console.log(hyundai_i10.name);
//    -> i10
//
//  hyundai_i10.eat();
//    - Calls the empty method - runs fine, prints NOTHING.
//
//  let hyundai_creta = new Car("creta");
//  console.log(hyundai_creta.name);
//    -> creta
//
//  Expected output of the whole file:
//    i10
//    creta
//
//  MEMORY VIEW: two separate objects, each with its OWN copy
//  of name. The method eat() lives ONCE on the prototype and
//  is shared - that is why `new` twice is cheap.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A CAR FACTORY has a machine (the class). Every time the
//  machine runs, it makes ONE car. You tell the machine the
//  MODEL NAME as it starts; the machine writes that name on
//  the car it makes.
//  new Car("i10")  -> machine makes a car named "i10".
//  new Car("creta") -> machine makes ANOTHER car named
//  "creta".
//  The machine (constructor) is the same; the cars (objects)
//  are different.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: the SAME Car with a useful method instead of the
// empty eat()
class Car2 {
    constructor(assigned_name) {
        this.name = assigned_name;
    }
    drive() {
        console.log(this.name + " is driving");
    }
}
let carA = new Car2("i10");
carA.drive();            // -> i10 is driving
let carB = new Car2("creta");
carB.drive();            // -> creta is driving

// Example 2: a constructor with TWO parameters
class Student {
    constructor(studentName, className) {
        this.studentName = studentName;
        this.className = className;
    }
    introduce() {
        console.log(
            "Hi, I am " + this.studentName + " from class " + this.className
        );
    }
}
let s1 = new Student("Madhu", "QA-1");
s1.introduce();          // -> Hi, I am Madhu from class QA-1

// Example 3: a constructor with a DEFAULT parameter value -
// used when no argument is passed
class Laptop {
    constructor(brand, ram) {
        this.brand = brand;
        this.ram = ram === undefined ? 8 : ram;
    }
    specs() {
        console.log(this.brand + " with " + this.ram + "GB RAM");
    }
}
let lp1 = new Laptop("Dell");       // ram defaults to 8
lp1.specs();                        // -> Dell with 8GB RAM
let lp2 = new Laptop("MacBook", 16);
lp2.specs();                        // -> MacBook with 16GB RAM

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: MULTIPLE objects from one class - the class is
// the blueprint, the objects are independent
class TestUser {
    constructor(userName, role) {
        this.userName = userName;
        this.role = role;
        this.isLoggedIn = false;
    }
    login() {
        this.isLoggedIn = true;
        console.log(this.userName + " (" + this.role + ") logged in");
    }
    logout() {
        this.isLoggedIn = false;
        console.log(this.userName + " logged out");
    }
}
let adminUser = new TestUser("admin_qa", "admin");
let normalUser = new TestUser("user_qa", "user");
adminUser.login();        // -> admin_qa (admin) logged in
normalUser.login();       // -> user_qa (user) logged in
console.log(normalUser.isLoggedIn);   // -> true
// adminUser and normalUser have SEPARATE isLoggedIn flags.

// Example 5: class + methods with parameters - like a mini
// Page Object in plain JS
class LoginPage {
    constructor(url) {
        this.url = url;
    }
    open() {
        console.log("Opening " + this.url);
    }
    loginWith(userName, password) {
        console.log("Logging in with " + userName + " / " + password);
    }
}
let loginPage = new LoginPage("https://staging.app.com/login");
loginPage.open();                  // -> Opening https://...
loginPage.loginWith("qa_user", "pass123");
// -> Logging in with qa_user / pass123

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a class hierarchy with constructors + super() -
// the bridge to the OOP chapters (inheritance, overriding)
class BaseCar {
    constructor(brand) {
        this.brand = brand;
    }
    start() {
        console.log(this.brand + " engine started");
    }
}
class ElectricCar extends BaseCar {
    constructor(brand, batteryKwh) {
        super(brand);              // call the parent constructor
        this.batteryKwh = batteryKwh;
    }
    start() {
        super.start();             // parent behaviour...
        console.log("Silent electric motor running");  // + own
    }
    charge() {
        console.log("Charging " + this.batteryKwh + "kWh battery");
    }
}
let tesla = new ElectricCar("Tesla", 75);
tesla.start();
// -> Tesla engine started
// -> Silent electric motor running
tesla.charge();
// -> Charging 75kWh battery
let i10 = new BaseCar("Hyundai");
i10.start();
// -> Hyundai engine started
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting `new` when creating an object.
//     let car = Car("i10");   // TypeError - constructor
//                              // cannot be invoked without new
//     Always: let car = new Car("i10");
//  MISTAKE 2: thinking the constructor is called manually.
//     constructor() runs AUTOMATICALLY on `new`. Calling
//     car.constructor("x") afterwards creates a NEW property
//     instead of re-initialising - never do it.
//  MISTAKE 3: expecting hyundai_i10.eat() to print something.
//     eat() has an EMPTY body - it prints nothing. The file's
//     output is only i10 and creta (the two console.logs).
//  MISTAKE 4: using a method name that collides with a
//     property or forgetting `this`.
//     console.log(name) inside drive() would look for a local
//     variable - you must write this.name.
//  MISTAKE 5: in TypeScript, forgetting the field declaration.
//     class Car { constructor(assigned_name) { this.name =
//     assigned_name; } }  // TS error: property 'name' does
//     not exist. Declare `name;` or use constructor(name) with
//     a public/private parameter property.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Name the constructor parameter clearly and store it with
//    this.name = assigned_name (or use shorthand in modern JS
//    with parameter properties in TS).
//  * Give classes MEANINGFUL methods (drive, login, open) -
//    an empty method like eat() on a Car is a code smell.
//  * Create objects with `new` and keep the class name
//    capitalised (Car, LoginPage) - a naming convention that
//    signals "use with new".
//  * Store related state in the constructor so every object
//    starts life complete (like isLoggedIn = false in Example
//    4).
//  * Use default parameter values for optional constructor
//    inputs (Example 3).
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept          | JavaScript             | Java              |
//  |------------------|------------------------|-------------------|
//  | Blueprint        | class Car { }          | class Car { }     |
//  | Constructor      | constructor(name) {}   | Car(String name) {} |
//  | Create object    | new Car("i10")         | new Car("i10")    |
//  | Field            | this.name = name       | private String name; this.name = name; |
//  | Type             | dynamic (no types)     | static (String)   |
//
//  Similarities: both use class + new; both run a constructor
//  on creation; both store per-object state.
//  Differences: JavaScript has NO field declarations and no
//  types - this.name is created on assignment. Java requires
//  typed fields (private String name) and its constructor name
//  MATCHES the class name; JS always uses `constructor`.
//  Java is compiled and type-checked; JS runs directly (this
//  file runs with `node 206.js` and prints i10 / creta).
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is a parameterized constructor?
//     A: A constructor that ACCEPTS arguments and stores them
//        on the new object - here it takes assigned_name and
//        sets this.name.
//  Q2 (Beginner): What does this file print?
//     A: i10 and creta (the two names). hyundai_i10.eat()
//        prints nothing because eat() is empty.
//  Q3 (Intermediate): How many objects and how many methods
//     does the file create?
//     A: TWO objects (hyundai_i10, hyundai_creta), each with
//        its own name; ONE shared method eat() on the
//        prototype.
//  Q4 (Intermediate): What happens internally on new Car("i10")?
//     A: JS allocates an object, sets its prototype to
//        Car.prototype, runs the constructor with this bound to
//        the new object (this.name = "i10"), and returns it.
//  Q5 (Senior SDET): Why does an SDET learn class basics in
//     plain JS before TypeScript?
//     A: Frameworks (Playwright/Cypress custom classes, page
//        objects, fixtures, API clients) are built from
//        classes. Knowing plain-JS mechanics (this, prototype,
//        constructors) makes TypeScript's added rules (types,
//        implements, visibility) meaningful - and debugging
//        transpiled code is far easier.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's output, run it with node, and
//       confirm (i10 / creta).
//    2. Create a third Car ("venue") and log its name.
//    3. Replace the empty eat() with a honk() method that logs
//       "<name> says beep beep" and call it on both cars.
//  2 MEDIUM:
//    4. Build a BankAccount class with constructor(holder,
//       balance) and deposit()/withdraw() methods that update
//       this.balance.
//    5. Create the TestUser class (Example 4) with a
//       statusMessage() method showing login state.
//  1 HARD:
//    6. Build a small page-object framework in plain JS: a
//       LoginPage class (url, open(), loginWith()) plus a
//       DashboardPage class, then a test flow that logs in and
//       verifies - and finally convert one class to TypeScript
//       (add the field declaration) to feel the difference.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. The constructor runs:
//     a) when you call it manually   b) automatically on
//     `new Car(...)`   c) never                            -> b
//  2. hyundai_i10.name is:
//     a) "creta"   b) "i10"   c) undefined                -> b
//  3. hyundai_i10.eat() prints:
//     a) nothing   b) "eating"   c) an error              -> a
//  4. This file creates:
//     a) one object   b) two objects   c) three objects   -> b
//  5. this inside the constructor refers to:
//     a) the class   b) the NEW object being created
//     c) the global object                                -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Page Object Model: constructor stores the page URL; page
//    classes (LoginPage, DashboardPage) are created per test.
//  * API test clients: class ApiClient { constructor(baseURL)
//    } reused by every test with different base URLs.
//  * Test data builders: class UserBuilder with a constructor
//    and chainable methods.
//  * Fixtures/hooks: classes with constructor-based setup map
//    to beforeEach-style lifecycle.
//  * Framework utilities: driver factories, config loaders and
//    reporters are all constructor-based classes in Playwright
//    /Cypress/Selenium JS projects.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Class = blueprint; new Car("i10") = one object from it.
//  * Parameterized constructor: constructor(assigned_name) {
//    this.name = assigned_name; } - runs automatically on new.
//  * this = the brand-new object; each object owns its name.
//  * eat(){} is an EMPTY method - calling it prints nothing.
//  * File output: i10 / creta.
//  * Plain JS needs NO field declarations; TypeScript does
//    (or public parameter properties).
//  * Methods live once on the prototype and are shared.
//  * Real use: page objects, API clients, test data builders,
//    framework utilities.
// =============================================================
