// =============================================================
//  TOPIC: HIERARCHICAL INHERITANCE - ONE PARENT, MANY
//  CHILDREN (181.js)
//  Hierarchical inheritance = ONE parent class (Father) with
//  SEVERAL child classes (Son1, Son2, Son3), all extending
//  the SAME parent.
//  Every child shares the parent's behaviour, and each child
//  can add its OWN behaviour. This file only DECLARES the
//  empty classes - nothing is instantiated or called, so
//  running it prints NOTHING (the examples below show real
//  output).
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Father {

}
class Son1 extends Father {

}
class Son2 extends Father {

}
class Son3 extends Father {

}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class Father { }
//    - The PARENT (root). Empty body here - a placeholder
//      that every son will extend.
//
//  class Son1 extends Father { }
//  class Son2 extends Father { }
//  class Son3 extends Father { }
//    - THREE children, ALL extending the SAME parent Father.
//      This shape - one root, several branches - is called
//      HIERARCHICAL inheritance (like a family tree fanning
//      out, or a folder tree with one root).
//    - Each child is INDEPENDENT of the others: Son1 and
//      Son2 are siblings, NOT parent/child. Son1 knows
//      nothing about Son2's additions.
//    - Because every body is EMPTY, the children currently
//      behave identically. Real children would each add
//      their own methods (see the examples below).
//
//  IMPORTANT: running this file prints NOTHING. No object is
//  created and no method is called - the file is a
//  STRUCTURE-ONLY sketch of the concept.
//
//  Diagram of the hierarchy:
//            Father
//         /   |    \
//      Son1  Son2  Son3
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  One father, three sons. All three share the family name
//  and house rules (inherited from Father), but each son is
//  his own person - one may become a doctor, another an
//  engineer, the third an artist. Each son builds on the
//  SAME family base.
//  Hierarchical = one root, many branches. Son1, Son2 and
//  Son3 all extend Father; the siblings do NOT extend each
//  other.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: one parent, three children - the parent's method
// is shared by every child
class Animal {
    breathe() {
        console.log("Breathing...");
    }
}
class Dog extends Animal {
}
class Cat extends Animal {
}
class Cow extends Animal {
}
new Dog().breathe();      // -> Breathing...
new Cat().breathe();      // -> Breathing...
new Cow().breathe();      // -> Breathing...

// Example 2: each child ADDS its own method on top of the
// shared one
class Vehicle {
    start() {
        console.log("Engine started");
    }
}
class Car extends Vehicle {
    openTrunk() {
        console.log("Trunk opened");
    }
}
class Bike extends Vehicle {
    wheelie() {
        console.log("Wheelie!");
    }
}
const car = new Car();
car.start();              // -> Engine started (shared)
car.openTrunk();          // -> Trunk opened   (Car only)
const bike = new Bike();
bike.start();             // -> Engine started (shared)
bike.wheelie();           // -> Wheelie!       (Bike only)
// car.wheelie();         // TypeError - Car has no wheelie()

// Example 3: children can OVERRIDE the shared method without
// affecting their siblings
class Bird {
    sound() {
        console.log("generic chirp");
    }
}
class Parrot extends Bird {
    sound() {
        console.log("Polly wants a cracker");
    }
}
class Sparrow extends Bird {
    sound() {
        console.log("chirp chirp");
    }
}
new Parrot().sound();     // -> Polly wants a cracker
new Sparrow().sound();    // -> chirp chirp

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: the SDET hierarchy - one BasePage, three page
// children, each adding its own actions
class BasePage {
    constructor(name) {
        this.name = name;
    }
    open() {
        console.log("[OPEN] " + this.name);
    }
}
class LoginPage extends BasePage {
    constructor() {
        super("Login");
    }
    login(user) {
        console.log("[LOGIN] " + user);
    }
}
class DashboardPage extends BasePage {
    constructor() {
        super("Dashboard");
    }
    viewReports() {
        console.log("[VIEW] reports on " + this.name);
    }
}
class SettingsPage extends BasePage {
    constructor() {
        super("Settings");
    }
    changePassword() {
        console.log("[CHANGE] password on " + this.name);
    }
}
const loginPage = new LoginPage();
loginPage.open();              // -> [OPEN] Login
loginPage.login("qa_user");    // -> [LOGIN] qa_user
const dashPage = new DashboardPage();
dashPage.open();               // -> [OPEN] Dashboard
dashPage.viewReports();        // -> [VIEW] reports on Dashboard
// =============================================================

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 5: a polymorphic test that treats every page as its
// base type - siblings stay independent but uniform
class TestPage {
    constructor(name) {
        this.name = name;
    }
    verify() {
        console.log("[VERIFY] " + this.name + " loaded");
    }
}
class LoginPage2 extends TestPage {
    constructor() {
        super("Login");
    }
    verify() {
        super.verify();
        console.log("[VERIFY] login form visible");
    }
}
class CartPage2 extends TestPage {
    constructor() {
        super("Cart");
    }
    verify() {
        super.verify();
        console.log("[VERIFY] cart items listed");
    }
}
class CheckoutPage2 extends TestPage {
    constructor() {
        super("Checkout");
    }
    verify() {
        super.verify();
        console.log("[VERIFY] payment options visible");
    }
}
const pages = [
    new LoginPage2(),
    new CartPage2(),
    new CheckoutPage2()
];
pages.forEach(function (page) {
    page.verify();
    console.log("---");
});
// -> [VERIFY] Login loaded
// -> [VERIFY] login form visible
// -> ---
// -> [VERIFY] Cart loaded
// -> [VERIFY] cart items listed
// -> ---
// -> [VERIFY] Checkout loaded
// -> [VERIFY] payment options visible
// -> ---
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking Son1 can use Son2's methods.
//     Wrong guess: new Son1().son2OnlyMethod()
//     Siblings share only the PARENT's members. Son1 and
//     Son2 do not inherit from each other - each inherits
//     from Father alone.
//  MISTAKE 2: confusing hierarchical with multi-level.
//     Hierarchical = one parent, MANY children (this file).
//     Multi-level = a CHAIN: grandfather -> father -> son
//     (the 03 folder's 180.js).
//  MISTAKE 3: expecting this file to print something.
//     All five classes are empty and nothing is created or
//     called - running it prints NOTHING. It is a structural
//     sketch.
//  MISTAKE 4: giving the parent a constructor and forgetting
//     super(...) in the children's constructors.
//     class Father { constructor(n){ this.n = n; } }
//     class Son1 extends Father {
//         constructor(){ this.x = 1; }  // ReferenceError
//     }
//     Children with constructors MUST call super(...) first.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Put SHARED behaviour in the parent once; every child
//    inherits it automatically.
//  * Keep siblings independent - never let one child depend
//    on another child's methods.
//  * Have each child add only its OWN specific behaviour.
//  * If a child adds nothing, its empty body is fine.
//  * Call super(...) first in any child constructor.
//  * Use the hierarchy in loops: treat children as their
//    parent type and call the shared method polymorphically.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Hierarchical inheritance looks the same in Java.
//
//  | Concept          | JavaScript        | Java                       |
//  |------------------|-------------------|----------------------------|
//  | One parent       | class Father {}   | class Father {}            |
//  | Several children | class Son1 extends Father | class Son1 extends Father |
//  | Sibling access   | NO                | NO                         |
//  | Override         | son1.method()     | @Override method()         |
//
//  Similarities: both allow many children for one parent;
//  both forbid sibling-to-sibling inheritance; both let
//  children override shared methods independently.
//  Differences: Java classes and fields are typed and the
//  compiler enforces overrides with @Override; JS is untyped
//  and silently treats a misspelled override as a new
//  method. Java requires explicit visibility modifiers
//  (public/private) per member; JS class members are public
//  unless marked #.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): How many parents does Son2 have?
//     A: One - Father. Son1 and Son3 are its siblings, not
//        its parents.
//  Q2 (Beginner): What does running this file print?
//     A: Nothing. The classes are empty and nothing is
//        instantiated or called.
//  Q3 (Intermediate): Can Son1 call a method that only Son2
//     defines?
//     A: No. Siblings share the parent's members only; they
//        do not inherit from each other.
//  Q4 (Intermediate): What is the difference between
//     hierarchical and multi-level inheritance?
//     A: Hierarchical = one parent, many children (fan out).
//        Multi-level = a chain of parent->child->grandchild
//        (one line deep).
//  Q5 (Senior SDET): Where is hierarchical inheritance used
//     in a framework?
//     A: Page Object Models - one BasePage parent, many page
//        children (LoginPage, DashboardPage, CartPage), each
//        with its own locators/actions but shared open()/
//        verify(). A polymorphic loop treats them all as
//        BasePage and calls verify() uniformly.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Draw the hierarchy of this file as a tree diagram.
//    2. Add a shared method to Father (e.g. surname()) and
//       call it from all three sons.
//    3. Give Son1 its own method and confirm Son2 cannot
//       call it.
//  2 MEDIUM:
//    4. Build the BasePage hierarchy (Example 4) and add a
//       fourth child (ReportsPage) with its own action.
//    5. Override a shared method in two children differently
//       and show the outputs differ.
//  1 HARD:
//    6. Build a polymorphic verifier: TestPage parent with
//       verify(), three children overriding it with super
//       calls, and a runAll(pages) loop - then add a fourth
//       child and prove the loop needs no change.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. This file demonstrates:
//     a) multi-level inheritance   b) hierarchical
//     inheritance   c) mixins                                -> b
//  2. Son1, Son2 and Son3 all extend:
//     a) each other   b) Father   c) a base Object only      -> b
//  3. Running this file prints:
//     a) three lines   b) Father   c) nothing                -> c
//  4. Can Son1 call a method that only Son2 defines?
//     a) yes   b) no   c) only with super                    -> b
//  5. In hierarchical inheritance, the number of parents per
//     child is:
//     a) one   b) many   c) zero                             -> a
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Page Object Model: one BasePage parent; LoginPage,
//    DashboardPage, SettingsPage children - every page
//    inherits open()/verify(), each adds its own actions.
//  * Test data builders: one base Builder with typed
//    children for User, Order and Product test data.
//  * API clients: BaseClient parent with AuthClient,
//    UserClient, OrderClient children sharing request()
//    infrastructure.
//  * Polymorphic suites: a list of BasePage children runs
//    through one verify() loop - siblings stay independent
//    yet uniform.
//  * Framework scalability: adding a new page = new child
//    class; zero changes to shared code or runners.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Hierarchical inheritance = ONE parent (Father), MANY
//    children (Son1, Son2, Son3).
//  * All children share the parent's members.
//  * Siblings do NOT inherit from each other.
//  * Children may ADD their own methods or OVERRIDE shared
//    ones independently.
//  * This file is a structure-only sketch - empty classes,
//    no output.
//  * Multi-level (chain) and hierarchical (fan) are
//    DIFFERENT shapes - see 03/180.js for the chain.
//  * Real use: POM - one BasePage, many page children,
//    polymorphic verify() loops.
// =============================================================
