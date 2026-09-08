// =============================================================
//  TOPIC: SINGLE INHERITANCE - A CHILD CLASS REUSING A PARENT
//  CLASS (176_SI.js)
//  Inheritance = one class (child) gets everything another
//  class (parent) has. The child can then add its own things
//  or override the parent's.
//  This LoginPage class inherits from BasePage and does NOT
//  write a single method of its own - it simply reuses
//  pageName, open() and close() from its parent.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class BasePage {
    constructor(pageName) {
        this.pageName = pageName;
    }
    open() {
        console.log("Opening the page ");
    }
    close() {
        console.log("Closing the page ");
    }

}
class LoginPage extends BasePage {
}

let page = new LoginPage();
page.open();
page.close();

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class BasePage { ... }
//    - The PARENT (also called base / super) class. It holds
//      everything that EVERY page has: a pageName, open()
//      and close().
//
//  constructor(pageName) {
//      this.pageName = pageName;
//  }
//    - Stores the page name publicly.
//    - IMPORTANT: BasePage's constructor takes ONE argument
//      (pageName). LoginPage never calls super(...), so this
//      constructor is never used in the example below.
//
//  open() { console.log("Opening the page "); }
//  close() { console.log("Closing the page "); }
//    - Two methods every page can perform.
//
//  class LoginPage extends BasePage {
//  }
//    - THE INHERITANCE. The keyword is `extends`: LoginPage is
//      the CHILD of BasePage.
//    - The body is EMPTY. LoginPage writes nothing itself -
//      it inherits open(), close() and the constructor from
//      BasePage. This is the whole point of the example:
//      reuse WITHOUT rewriting.
//
//  let page = new LoginPage();
//    - Creates a LoginPage object.
//    - Since LoginPage defines NO constructor of its own, the
//      PARENT constructor runs automatically with NO argument:
//        this.pageName = undefined
//    - The code never uses pageName, so this is harmless in
//      this example - but it IS a hidden detail worth knowing
//      (the section on mistakes explains the fix: call
//      super(pageName)).
//
//  page.open();
//    - The method is NOT inside LoginPage, but the child
//      INHERITED it from BasePage -> prints:
//      "Opening the page "
//
//  page.close();
//    - Same story -> prints:
//      "Closing the page "
//
//  Expected output of the original program:
//    Opening the page
//    Closing the page
//
//  This is called SINGLE inheritance because one child has
//  exactly ONE parent. (Java is the same: one class, one
//  direct parent.)
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A child inherits from a parent: the child gets the
//  parent's name, habits and house rules WITHOUT re-learning
//  them from scratch.
//  BasePage is the parent "Page". LoginPage is the child.
//  LoginPage did not write open() or close() - it got them
//  for free, like a child receiving the family surname.
//  Inheritance = reuse. Write the common part ONCE in the
//  parent, let every child reuse it.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: animal family - child reuses the parent's method
class Animal {
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(this.name + " is eating");
    }
}
class Cat extends Animal {
}
const cat = new Cat("Whiskers");
cat.eat();              // -> Whiskers is eating (inherited!)

// Example 2: child adds its OWN method on top of the parent's
class Vehicle {
    constructor(brand) {
        this.brand = brand;
    }
    start() {
        console.log(this.brand + " engine started");
    }
}
class Bike extends Vehicle {
    wheelie() {
        console.log(this.brand + " is doing a wheelie");
    }
}
const bike = new Bike("Yamaha");
bike.start();           // -> Yamaha engine started (inherited)
bike.wheelie();         // -> Yamaha is doing a wheelie (own)

// Example 3: child USES the parent's constructor through
// super(name) - the correct way to pass data upward
class Student {
    constructor(name) {
        this.name = name;
    }
    study() {
        console.log(this.name + " is studying");
    }
}
class Topper extends Student {
    constructor(name, rank) {
        super(name);        // call parent constructor
        this.rank = rank;
    }
    celebrate() {
        console.log(this.name + " got rank " + this.rank);
    }
}
const top = new Topper("Madhu", 1);
top.study();                // -> Madhu is studying
top.celebrate();            // -> Madhu got rank 1

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: the BasePage pattern done RIGHT - the child
// passes its pageName up via super(pageName)
class BasePage2 {
    constructor(pageName) {
        this.pageName = pageName;
    }
    open() {
        console.log("Opening the page " + this.pageName);
    }
    close() {
        console.log("Closing the page " + this.pageName);
    }
}
class LoginPage2 extends BasePage2 {
    constructor() {
        super("Login");
    }
}
const lp = new LoginPage2();
lp.open();              // -> Opening the page Login
lp.close();             // -> Closing the page Login
console.log(lp.pageName); // -> Login

// Example 5: child ADDS new methods - page actions that only
// make sense for the child
class HomePage extends BasePage2 {
    constructor() {
        super("Home");
    }
    search(query) {
        console.log("Searching for " + query + " on " + this.pageName);
    }
}
const hp = new HomePage();
hp.open();              // -> Opening the page Home (inherited)
hp.search("Laptops");   // -> Searching for Laptops on Home (own)

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: SDET-style inheritance tree - BasePage holds the
// shared browser/page behaviour; LoginPage and ProductPage
// add only what is special to them. This is the real Page
// Object Model (POM) idea: common code lives once in the
// parent, children specialise it.
class BasePage3 {
    constructor(pageName) {
        this.pageName = pageName;
    }
    open(url) {
        console.log("Opening " + url + " (" + this.pageName + ")");
    }
    close() {
        console.log("Closing " + this.pageName);
    }
    waitForLoad() {
        console.log("Waiting for " + this.pageName + " to load");
    }
}
class LoginPage3 extends BasePage3 {
    constructor() {
        super("LoginPage");
    }
    login(username, password) {
        console.log("Login as " + username + " with password " + password);
    }
    // override: login pages load a bit differently
    waitForLoad() {
        super.waitForLoad();                    // reuse parent
        console.log("Login form is visible");
    }
}
class ProductPage3 extends BasePage3 {
    constructor() {
        super("ProductPage");
    }
    addToCart(item) {
        console.log("Added " + item + " to cart");
    }
}
const login = new LoginPage3();
login.open("https://shop.example.com/login");
// -> Opening https://shop.example.com/login (LoginPage)
login.login("qa_user", "P@ssw0rd");
// -> Login as qa_user with password P@ssw0rd
login.waitForLoad();
// -> Waiting for LoginPage to load
// -> Login form is visible
const product = new ProductPage3();
product.open("https://shop.example.com/items/42");
// -> Opening https://shop.example.com/items/42 (ProductPage)
product.addToCart("Laptop");
// -> Added Laptop to cart
product.close();
// -> Closing ProductPage
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: writing a child constructor WITHOUT calling
//     super(...).
//     Wrong:  class LoginPage extends BasePage {
//                 constructor() { this.pageName = "Login"; }
//             }
//             // ReferenceError: Must call super constructor
//             // in derived class before accessing 'this'
//     Right:  class LoginPage extends BasePage {
//                 constructor() { super("Login"); }
//             }
//     A derived (child) constructor MUST call super() before
//     touching this.
//  MISTAKE 2: calling super() AFTER using this.
//     Wrong:  constructor(name) {
//                 this.name = name;   // ERROR
//                 super(name);
//             }
//     Right:  constructor(name) {
//                 super(name);        // super FIRST
//                 this.breed = breed; // then own fields
//             }
//  MISTAKE 3: forgetting that the empty child still runs the
//     parent constructor with NO arguments.
//     new LoginPage() (176.js) -> BasePage constructor runs
//     with pageName = undefined. Harmless here, but the fix
//     is to give the child its own constructor that calls
//     super("Login").
//  MISTAKE 4: thinking the child CANNOT add new methods.
//     It can: class LoginPage extends BasePage {
//                 login(u, p) { ... } }
//     The child = parent's methods + its own methods.
//  MISTAKE 5: using `extends` with a non-class.
//     class X extends 5 { }  // TypeError: Class extends value
//                             // 5 is not a constructor
//     extends needs a class (or a constructor function).
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Put SHARED behaviour in the parent (open/close/pageName)
//    and page-specific behaviour in the child (login,
//    search).
//  * Always call super(...) first inside a child constructor.
//  * If the child needs no extra fields, you can omit its
//    constructor entirely (the parent's runs automatically) -
//    but pass the arguments it needs.
//  * Keep the tree shallow: one or two levels is easier to
//    read than a deep chain.
//  * Name the parent clearly (BasePage) so the hierarchy is
//    obvious.
//  * Favour composition for very different behaviours, but
//    inheritance shines when children are genuine "is-a"
//    versions of the parent (LoginPage IS-A BasePage).
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  JavaScript `extends` works like Java's inheritance.
//
//  | Concept             | JavaScript            | Java                         |
//  |---------------------|-----------------------|------------------------------|
//  | Inheritance keyword | class B extends A     | class B extends A            |
//  | Parent constructor  | super(name)           | super(name)                  |
//  | Call parent method  | super.foo()           | super.foo()                  |
//  | Single inheritance  | one parent only       | one parent only              |
//  | Interfaces          | no (duck typing)      | interface keyword            |
//
//  Similarities: both use `extends` and `super`; both allow
//  only ONE direct parent; both let the child override
//  parent methods.
//  Differences: Java needs the `extends` declaration plus
//  typed fields; JS is untyped. Java constructors call
//  super() implicitly as the first statement when omitted -
//  JS ALWAYS requires an explicit super(...) in a child
//  constructor before using this. Java has `interface` for
//  contracts; JS uses plain methods and duck typing instead.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does `extends` do?
//     A: It makes one class the child of another, so the
//        child automatically gets the parent's methods and
//        fields.
//  Q2 (Beginner): Why can page.open() work when LoginPage has
//     no open() method?
//     A: Because LoginPage inherits open() from BasePage via
//        extends.
//  Q3 (Intermediate): What is super() and why is it needed?
//     A: super(...) calls the parent constructor. A child
//        constructor MUST call it before using this,
//        otherwise JavaScript throws a ReferenceError.
//  Q4 (Intermediate): How does the child call a parent
//     method?
//     A: With super.methodName(), e.g. super.waitForLoad()
//        inside an overriding method.
//  Q5 (Senior SDET): Where does single inheritance appear in
//     automation frameworks?
//     A: In the Page Object Model: a BasePage parent holds
//        shared browser actions (open, close, wait) and every
//        page class (LoginPage, ProductPage) extends it,
//        adding only its own locators and actions. This
//        removes duplication and makes the framework
//        maintainable.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a Gadget parent (powerOn()) and a Phone child
//       that inherits it. Call powerOn() on the child.
//    2. Make a Bird class extend Animal (Example 1) and add a
//       fly() method of its own.
//    3. Predict what page.open() prints if BasePage had
//       console.log("Opening the page " + this.pageName) and
//       LoginPage passes super("Login") - then run it.
//  2 MEDIUM:
//    4. Build BasePage2 with open/close using pageName, then
//       two children (LoginPage2, HomePage2) that pass their
//       own name to super.
//    5. Give the child an overriding waitForLoad() that calls
//       super.waitForLoad() then prints extra text.
//  1 HARD:
//    6. Design a small POM tree: BasePage(url), and three
//       children (LoginPage, ProductPage, CartPage) each with
//       one unique action - then write a test flow that uses
//       all three pages.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. LoginPage has no open() method, yet page.open() works
//     because of:
//     a) hoisting   b) inheritance via extends   c) a global
//     open()                                             -> b
//  2. page.open() prints:
//     a) Opening the page   b) Closing the page   c) Login
//                                                       -> a
//  3. A child constructor must call ____ before using this:
//     a) this.name   b) super()   c) return               -> b
//  4. In 176.js, new LoginPage() results in this.pageName
//     being:
//     a) "Login"   b) undefined   c) an error             -> b
//  5. Single inheritance means:
//     a) one child, many parents   b) one child, one
//     parent   c) no parent at all                        -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Page Object Model (Playwright/Cypress/Selenium): the
//    BasePage pattern above IS the POM. Shared actions live
//    in the parent; page classes extend it - exactly what
//    this teacher file demonstrates with BasePage ->
//    LoginPage.
//  * Test base classes: common setup/teardown, launch and
//    assertions in a base test class; feature tests extend
//    it.
//  * API test clients: a BaseApiClient parent (request(),
//    headers, auth) with LoginApi / UserApi children.
//  * Reusable assertions: a BaseAssertions parent extended
//    by WebAssertions and ApiAssertions.
//  * Maintainability: fixing open() once in BasePage fixes
//    every page class that extends it - the #1 reason
//    frameworks use inheritance.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Inheritance = child (LoginPage) reuses parent
//    (BasePage) via `extends`.
//  * The child can be EMPTY and still inherit open/close.
//  * The child can ADD its own methods (login, search).
//  * The child can OVERRIDE parent methods and call the
//    parent version with super.method().
//  * Child constructors MUST call super(...) before using
//    this - otherwise ReferenceError.
//  * new LoginPage() with no child constructor runs the
//    parent constructor with pageName = undefined.
//  * Single inheritance = ONE parent per class (same as
//    Java).
//  * Original file output: Opening the page, Closing the
//    page.
//  * Real use: Page Object Model - BasePage shared by every
//    page class; one fix in the parent fixes all children.
// =============================================================
