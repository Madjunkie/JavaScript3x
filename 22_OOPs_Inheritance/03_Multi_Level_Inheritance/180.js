// =============================================================
//  TOPIC: MULTI-LEVEL INHERITANCE - GRANDFATHER -> FATHER ->
//  SON (180.js)
//  A CHAIN of inheritance, three levels deep:
//      BasePage   (grandparent) - name + open()
//          |
//      AuthPage   (parent)      - adds login()
//          |
//      AdminPage  (child)       - adds manageUsers()
//  AdminPage inherits from AuthPage AND (through it) from
//  BasePage - so it can call open(), login() AND
//  manageUsers(). This is multi-LEVEL inheritance: one class
//  may have many indirect ancestors.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

// Grand Father -> Father -> Son
// BasePage -> AuthPape -> AdminPage

class BasePage {
    constructor(name) {
        this.name = name;
    }
    open() {
        console.log("[OPEN] " + this.name);
    }
}

class AuthPage extends BasePage {
    login(user) {
        console.log("[LOGIN] " + user);
    }
}

class AdminPage extends AuthPage {
    constructor() {
        super("Admin Panel");
    }

    manageUsers() {
        console.log("[ADMIN] Managing users");
    }
}

let admin = new AdminPage();
admin.open();
admin.login("superadmin");
admin.manageUsers();

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  // Grand Father -> Father -> Son
//  // BasePage -> AuthPape -> AdminPage
//    - The teacher's map of the hierarchy. ("AuthPape" is a
//      typo for "AuthPage" - preserved verbatim. The chain:
//      BasePage -> AuthPage -> AdminPage.)
//
//  class BasePage { ... }
//    - LEVEL 1 (grandparent). Holds name and open().
//
//  constructor(name) { this.name = name; }
//    - Stores the page name.
//
//  open() { console.log("[OPEN] " + this.name); }
//    - Prints "[OPEN] <name>".
//
//  class AuthPage extends BasePage { login(user) {...} }
//    - LEVEL 2 (parent). Extends BasePage, adding ONE method:
//      login(). AuthPage can now ALSO use open() and name
//      from BasePage - it just does not write them again.
//
//  class AdminPage extends AuthPage { ... }
//    - LEVEL 3 (child). Extends AuthPage - NOT BasePage
//      directly. Through the chain it inherits EVERYTHING:
//      manageUsers() (own), login() (from AuthPage), and
//      open() + name (from BasePage).
//
//  constructor() { super("Admin Panel"); }
//    - Calls AuthPage's constructor... which (since AuthPage
//      has no constructor of its own) chains up to
//      BasePage's constructor, setting this.name =
//      "Admin Panel". The super(...) call travels up the
//      whole chain.
//
//  manageUsers() { console.log("[ADMIN] Managing users"); }
//    - AdminPage's OWN method.
//
//  let admin = new AdminPage();
//    - One AdminPage object named "Admin Panel".
//
//  admin.open();
//    - Inherited from BasePage (2 levels up):
//      -> [OPEN] Admin Panel
//
//  admin.login("superadmin");
//    - Inherited from AuthPage (1 level up):
//      -> [LOGIN] superadmin
//
//  admin.manageUsers();
//    - Own method:
//      -> [ADMIN] Managing users
//
//  Expected output:
//    [OPEN] Admin Panel
//    [LOGIN] superadmin
//    [ADMIN] Managing users
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A family tree: grandfather, father, son. The son inherits
//  the father's skills AND the grandfather's skills - he
//  never met the grandfather's teachers, yet he has their
//  knowledge too.
//  AdminPage is the son: it can manageUsers() (its own),
//  login() (from AuthPage, the father) and open() (from
//  BasePage, the grandfather). Every level adds ONE skill,
//  and the chain passes everything downward.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: a 2-level chain - child calls the grandparent's
// method through the parent
class GrandParent {
    familyName() {
        console.log("Family: Kumar");
    }
}
class Parent extends GrandParent {
}
class Child extends Parent {
}
new Child().familyName();      // -> Family: Kumar

// Example 2: each level ADDS one method; the deepest child
// has all of them
class Vehicle {
    start() {
        console.log("Engine started");
    }
}
class Car extends Vehicle {
    honk() {
        console.log("Honk honk!");
    }
}
class SportsCar extends Car {
    boost() {
        console.log("NOS boost engaged!");
    }
}
const sc = new SportsCar();
sc.start();      // -> Engine started   (Vehicle)
sc.honk();       // -> Honk honk!        (Car)
sc.boost();      // -> NOS boost engaged! (SportsCar)

// Example 3: every level can also OVERRIDE a method from
// above
class Animal {
    speak() {
        console.log("Animal sound");
    }
}
class Dog extends Animal {
    speak() {
        console.log("Woof!");
    }
}
class Puppy extends Dog {
}
new Puppy().speak();      // -> Woof! (Dog's override wins)

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: constructors up the chain - super() must be
// called at EVERY level that has a constructor
class A {
    constructor() {
        console.log("A constructed");
    }
}
class B extends A {
    constructor() {
        super();
        console.log("B constructed");
    }
}
class C extends B {
    constructor() {
        super();
        console.log("C constructed");
    }
}
new C();
// -> A constructed
// -> B constructed
// -> C constructed

// Example 5: a level can override AND reuse the grandparent
// through its parent
class Machine {
    start() {
        console.log("Machine: power on");
    }
}
class Computer extends Machine {
    start() {
        console.log("Computer: booting OS");
    }
}
class Laptop extends Computer {
    start() {
        super.start();           // Computer's version
        console.log("Laptop: opening lid");
    }
}
new Laptop().start();
// -> Computer: booting OS
// -> Laptop: opening lid

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: the SDET three-level page hierarchy - BasePage
// (shared), AuthPage (logged-in pages), AdminPage (admin
// only). A test can treat admin as any of the three types.
class BasePage2 {
    constructor(name) {
        this.name = name;
    }
    open() {
        console.log("[OPEN] " + this.name);
    }
    verify() {
        console.log("[VERIFY] " + this.name + " loaded");
    }
}
class AuthPage2 extends BasePage2 {
    login(user) {
        console.log("[LOGIN] " + user);
    }
    logout() {
        console.log("[LOGOUT] " + this.name);
    }
}
class AdminPage2 extends AuthPage2 {
    constructor() {
        super("Admin Panel");
    }
    manageUsers() {
        console.log("[ADMIN] Managing users");
    }
    // override: admins also verify the user table
    verify() {
        super.verify();                 // base check
        console.log("[VERIFY] user table visible");
    }
}
const admin2 = new AdminPage2();
admin2.open();
// -> [OPEN] Admin Panel
admin2.login("superadmin");
// -> [LOGIN] superadmin
admin2.verify();
// -> [VERIFY] Admin Panel loaded
// -> [VERIFY] user table visible
admin2.logout();
// -> [LOGOUT] Admin Panel
admin2.manageUsers();
// -> [ADMIN] Managing users
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting super(...) at a middle level.
//     class AuthPage extends BasePage {
//         constructor(name) {
//             // forgot super(name)
//             this.name = name;   // ReferenceError
//         }
//     }
//     Every level with a constructor MUST call super() before
//     touching this.
//  MISTAKE 2: thinking AdminPage can only call methods one
//     level up.
//     admin.open() works though open() lives TWO levels up in
//     BasePage - inheritance passes through the whole chain.
//  MISTAKE 3: assuming super.open() inside AdminPage jumps
//     straight to BasePage.
//     super refers to the IMMEDIATE parent (AuthPage).
//     AuthPage has no open(), so the lookup continues up to
//     BasePage - but the reference is still "one level up".
//  MISTAKE 4: building very deep chains.
//     A 7-level hierarchy is hard to read and debug.
//     Prefer shallow chains (2-3 levels) plus mixins or
//     composition for extra behaviour.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Keep the hierarchy SHALLOW - 2 or 3 levels is enough
//    for almost any framework page tree.
//  * Add one clear responsibility per level (BasePage:
//    open/close; AuthPage: login/logout; AdminPage: admin
//    actions).
//  * Always call super(...) first in every constructor.
//  * Use super.method() in an override when the parent's
//    behaviour must also run.
//  * When a level adds NO behaviour, it needs no body at all
//    (class AuthPage extends BasePage {} is legal).
//  * Consider mixins/composition when the chain gets deep.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Multi-level inheritance works the same in Java.
//
//  | Concept          | JavaScript             | Java                   |
//  |------------------|------------------------|------------------------|
//  | Chain            | class C extends B ...  | class C extends B ...  |
//  | 3 levels         | A -> B -> C            | A -> B -> C            |
//  | super() ctor     | mandatory in child     | implicit if omitted    |
//  | super.method()   | immediate parent       | immediate parent       |
//  | instanceof chain | C instanceof A: true   | c instanceof A: true   |
//
//  Similarities: both allow chains of any depth; both pass
//  super() up the chain; both resolve super.method() via the
//  IMMEDIATE parent first, then upward.
//  Differences: Java inserts an implicit super() when a
//  constructor omits it; JavaScript THROWS a ReferenceError
//  if a derived constructor never calls super(). Java
//  requires the child constructor's FIRST statement to be
//  super(); JS only requires it before the first this. Java
//  types every field; JS does not.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): How many levels does this file's chain
//     have?
//     A: Three - BasePage (1) -> AuthPage (2) -> AdminPage
//        (3).
//  Q2 (Beginner): Why can admin.open() work when AdminPage
//     never defines open()?
//     A: Because open() is inherited through the chain -
//        AdminPage extends AuthPage extends BasePage.
//  Q3 (Intermediate): Where does super("Admin Panel") end up
//     being executed?
//     A: In BasePage's constructor. AuthPage has no
//        constructor of its own, so the super call travels
//        up until it finds one (or reaches the top).
//  Q4 (Intermediate): What is the difference between single
//     and multi-level inheritance?
//     A: Single = one child, one parent. Multi-level = a
//        CHAIN - a child inherits from a parent that itself
//        inherits from a grandparent.
//  Q5 (Senior SDET): How would you structure page objects
//     with three levels?
//     A: BasePage (shared open/close/verify), AuthPage (login
//        flows), AdminPage (admin features). The deepest
//        class is still usable as any ancestor - tests get
//        reusable, layered page objects without duplication.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's exact output before running it.
//    2. Add a method at the BasePage level (e.g. close()) and
//       call it on the admin object.
//    3. Create a 4-level chain (A -> B -> C -> D) where D
//       calls a method defined in A.
//  2 MEDIUM:
//    4. Add an override of open() in AdminPage that calls
//       super.open() and prints an extra admin line.
//    5. Build the Example 6 hierarchy and add a UserPage2
//       between AuthPage2 and AdminPage2.
//  1 HARD:
//    6. Build a 3-level test framework: BaseTest (setup/
//       teardown), APITest (adds auth), AdminAPITest (adds
//       admin token) - each level with constructors calling
//       super, and run a full lifecycle from the deepest
//       class.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. The chain in this file is:
//     a) AdminPage -> AuthPage -> BasePage   b) BasePage ->
//     AuthPage -> AdminPage   c) BasePage only             -> b
//  2. admin.open() prints:
//     a) [OPEN] Admin Panel   b) [LOGIN] superadmin
//     c) [ADMIN] Managing users                            -> a
//  3. super("Admin Panel") ultimately runs:
//     a) AuthPage's constructor   b) BasePage's constructor
//     c) no constructor                                     -> b
//  4. manageUsers() is defined in:
//     a) BasePage   b) AuthPage   c) AdminPage             -> c
//  5. The typo "AuthPape" in the teacher's comment refers to:
//     a) AuthPage   b) AdminPage   c) BasePage             -> a
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Page Object Model: a three-level page tree (BasePage ->
//    AuthPage -> AdminPage) models real apps where some
//    pages require login and some require admin rights.
//  * Layered test bases: BaseTest -> APITest -> AdminAPITest
//    lets suites reuse setup while adding permissions at
//    each level.
//  * Playwright/Cypress: hierarchy keeps locators and
//    actions in the correct layer - admin tests inherit
//    login flows automatically.
//  * Framework maintainability: fixing open() in BasePage
//    fixes every descendant page at every level.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Multi-level inheritance = a CHAIN (BasePage -> AuthPage
//    -> AdminPage).
//  * Each level adds its own method: open() / login() /
//    manageUsers().
//  * The deepest class can call methods from EVERY ancestor.
//  * super(...) travels UP the chain until it finds a
//    constructor (here: BasePage's).
//  * super.method() refers to the IMMEDIATE parent, then the
//    lookup continues upward.
//  * Every level with a constructor must call super() before
//    this.
//  * Keep chains shallow (2-3 levels).
//  * Original output: [OPEN] Admin Panel / [LOGIN]
//    superadmin / [ADMIN] Managing users.
//  * Real use: layered page objects and test base classes.
// =============================================================
