// =============================================================
//  TOPIC: ENCAPSULATION - PRIVATE FIELDS (#) WITH GETTER AND
//  SETTER METHODS (169.js)
//  Encapsulation = keep data safe INSIDE the class and control
//  who can read it or change it from outside.
//  This Person class hides its children (#child1, #child2) and
//  only allows access through the getChild1() / setChild1()
//  methods - like a parent deciding who may ask about the kids.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Person{
        // hide your chids
        #child1;
        #child2;
        // private
    constructor(name, ch1, ch2) {
        this.name = name;
        this.#child1 = ch1
        this.#child2 = ch2;
    }
    getChild1(){
        return this.#child1;
    }

    setChild1(changed_name){
        this.#child1 = changed_name;
    }
}
let p = new Person("Pramod", "Vrad", "Jenny");
// console.log(p.#child1);
console.log(p.getChild1());
p.setChild1("VIRAD");
console.log(p.getChild1());

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class Person{ ... }
//    - A blueprint. "Person" describes what every person object
//      will contain.
//
//  // hide your chids
//    - Teacher's comment: "children stay hidden". ("chids" is
//      a typo for "children" - preserved verbatim.)
//
//  #child1;
//  #child2;
//    - PRIVATE fields. The # means ONLY code inside this class
//      can read or change them. They start empty; the
//      constructor fills them.
//
//  // private
//    - Teacher's reminder that both fields are private.
//
//  constructor(name, ch1, ch2) {
//      this.name = name;
//      this.#child1 = ch1
//      this.#child2 = ch2;
//  }
//    - Runs automatically when we write new Person(...).
//      name is stored PUBLICLY (this.name). The two children
//      are stored PRIVATELY (#child1, #child2).
//    - Note: no semicolon after this.#child1 = ch1 - valid
//      JavaScript (automatic semicolon insertion).
//
//  getChild1(){
//      return this.#child1;
//  }
//    - A GETTER method: the only safe way to READ child1 from
//      outside. It returns the private value.
//
//  setChild1(changed_name){
//      this.#child1 = changed_name;
//  }
//    - A SETTER method: the only safe way to CHANGE child1
//      from outside. It writes the new value into the private
//      field.
//
//  let p = new Person("Pramod", "Vrad", "Jenny");
//    - Creates one Person object:
//        p.name   -> "Pramod"   (public)
//        p.#child1 -> "Vrad"    (private)
//        p.#child2 -> "Jenny"   (private)
//
//  // console.log(p.#child1);
//    - COMMENTED OUT on purpose. If uncommented, this line
//      would CRASH with:
//        SyntaxError: Private field '#child1' must be declared
//        in an enclosing class
//    - Outside code cannot touch a # field directly.
//
//  console.log(p.getChild1());
//    - Calls the getter -> prints "Vrad".
//
//  p.setChild1("VIRAD");
//    - Calls the setter -> #child1 changes from "Vrad" to
//      "VIRAD". p.name and #child2 stay untouched.
//
//  console.log(p.getChild1());
//    - Calls the getter again -> prints "VIRAD".
//
//  Expected output of the original program:
//    Vrad
//    VIRAD
//  Note: #child2 ("Jenny") never appears - there is no getter
//  or setter for it, so it stays COMPLETELY hidden. This is
//  "least privilege": we expose only what the outside needs.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A private field is like a locked diary: only YOU (the
//  class) can open it. A public field is like a name tag on
//  your shirt - everyone can see it.
//  The getter is a window (look but do not touch). The setter
//  is a door with a guard (the guard lets you put something
//  new inside). Encapsulation = the class decides what the
//  outside world is allowed to see and change.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: piggy bank - coins are private, only a method
// can read them
class PiggyBank {
    #coins;
    constructor(coins) {
        this.#coins = coins;
    }
    getCoins() {
        return this.#coins;
    }
    addCoin() {
        this.#coins = this.#coins + 1;
    }
}
const bank = new PiggyBank(5);
console.log(bank.getCoins());   // -> 5
bank.addCoin();                 // only the class can change it
console.log(bank.getCoins());   // -> 6

// Example 2: getter + setter pair - read and update a
// private nickname
class Nickname {
    #nick;
    constructor(nick) {
        this.#nick = nick;
    }
    getNick() {
        return this.#nick;
    }
    setNick(newNick) {
        this.#nick = newNick;
        console.log("Nickname updated!");
    }
}
const n = new Nickname("Pramod");
console.log(n.getNick());      // -> Pramod
n.setNick("Virad");            // -> Nickname updated!
console.log(n.getNick());      // -> Virad

// Example 3: private means private - outside code cannot peek
class SecretBox {
    #secret = "open sesame";
    getSecret() {
        return this.#secret;
    }
}
const box = new SecretBox();
console.log(box.getSecret());  // -> open sesame
// console.log(box.#secret);   // SyntaxError - private field

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: setter with VALIDATION - bad data is rejected
// before it reaches the private field
class Employee {
    #name;
    constructor(name) {
        this.#name = name;
    }
    getName() {
        return this.#name;
    }
    setName(newName) {
        if (newName.length < 2) {
            console.log("Name too short - not changed");
            return;             // keep the old name
        }
        this.#name = newName;
    }
}
const e = new Employee("Ram");
console.log(e.getName());          // -> Ram
e.setName("R");                    // -> Name too short - not changed
console.log(e.getName());          // -> Ram (old value kept)
e.setName("Rama");
console.log(e.getName());          // -> Rama

// Example 5: setter with a PERMISSION CHECK - the old PIN
// must be correct before a new PIN is accepted
class BankCard {
    #pin;
    constructor(pin) {
        this.#pin = pin;
    }
    checkPin(guess) {
        return guess === this.#pin;
    }
    changePin(oldPin, newPin) {
        if (this.checkPin(oldPin)) {
            this.#pin = newPin;
            console.log("PIN changed");
        } else {
            console.log("Wrong old PIN - not allowed");
        }
    }
}
const card = new BankCard(1234);
console.log(card.checkPin(1234));   // -> true
card.changePin(9999, 1111);         // -> Wrong old PIN - not allowed
card.changePin(1234, 4321);         // -> PIN changed
console.log(card.checkPin(1234));   // -> false (old PIN is gone)
console.log(card.checkPin(4321));   // -> true (new PIN works)

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: full SDET-style class - a test user whose
// password stays private and whose role can only be changed
// with admin permission
class TestUser {
    #password;
    #role;
    constructor(username, password, role) {
        this.username = username;    // public - safe to show
        this.#password = password;   // private - secret
        this.#role = role;           // private - protected
    }
    getRole() {
        return this.#role;
    }
    login(attempt) {
        const ok = attempt === this.#password;
        if (ok) {
            console.log("Login OK as " + this.username);
        } else {
            console.log("Login failed for " + this.username);
        }
        return ok;    // -> true / false, usable in an assert
    }
    setRole(newRole, isAdmin) {
        if (isAdmin) {
            this.#role = newRole;
            console.log("Role updated to " + newRole);
        } else {
            console.log("Only an admin can change roles");
        }
    }
}
const t = new TestUser("qa_user", "P@ssw0rd", "viewer");
console.log(t.getRole());            // -> viewer
t.login("P@ssw0rd");                 // -> Login OK as qa_user
t.login("wrongpass");                // -> Login failed for qa_user
t.setRole("admin", false);           // -> Only an admin can change roles
console.log(t.getRole());            // -> viewer (unchanged)
t.setRole("admin", true);            // -> Role updated to admin
console.log(t.getRole());            // -> admin
// console.log(t.#password);         // SyntaxError - private

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: reading p.#child1 outside the class.
//     Wrong:  console.log(p.#child1);   // SyntaxError
//     Right:  console.log(p.getChild1());
//  MISTAKE 2: thinking one setter updates every private field.
//     Wrong:  p.setChild1("VIRAD") then expecting #child2 to
//             change too.
//     Right:  each private field needs its own setter; the
//             teacher intentionally gave #child2 NO setter -
//             that field can never be changed from outside.
//  MISTAKE 3: forgetting to DECLARE the # field in the class
//     body.
//     Wrong:  class X { constructor(v){ this.#v = v } }
//             // SyntaxError: #v must be declared first
//     Right:  class X { #v; constructor(v){ this.#v = v } }
//  MISTAKE 4: naming a field _child1 (underscore) and calling
//     it private.
//     _child1 is only a CONVENTION - outside code can still
//     read p._child1. Real privacy needs the # symbol.
//  MISTAKE 5: forgetting that getChild1() is a METHOD - it
//     needs parentheses.
//     Wrong:  p.getChild1      // undefined (method not called)
//     Right:  p.getChild1()
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Start private fields with # when the value must not be
//    changed freely from outside (secrets, ids, state).
//  * Expose data through getter/setter methods, never by
//    making the # field public.
//  * Validate inside the setter BEFORE storing the new value.
//  * Grant the LEAST access needed: if nothing outside needs
//    to change #child2, do not write a setChild2() at all.
//  * Keep method names clear: getChild1 / setChild1.
//  * Do not confuse # privacy (real, enforced) with security:
//    # hides data from other CODE, not from a hacker who can
//    read memory or DevTools. Real secrets belong in
//    environment variables.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  # is JavaScript's version of Java's `private` keyword.
//
//  | Concept          | JavaScript              | Java                          |
//  |------------------|-------------------------|-------------------------------|
//  | Private field    | #child1                 | private String child1;        |
//  | Public field     | this.name               | public String name;           |
//  | Getter           | getChild1() {...}       | public String getChild1()     |
//  | Setter           | setChild1(v) {...}      | public void setChild1(String) |
//  | Outside access   | SyntaxError (parse)     | compile error                 |
//  | Access from code | only inside the class   | only inside the class         |
//
//  Similarities: both hide data from outside code, both use
//  the same getX()/setX() naming idea, both encourage
//  access through methods.
//  Differences: Java needs the `private` keyword plus a type
//  (String, int); JS uses # with no type. Java rejects the
//  mistake when the code is COMPILED; JS throws when the file
//  is LOADED. Java setter parameters are typed; a JS setter
//  accepts any value, so JS setters need manual validation.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does the # in front of #child1 mean?
//     A: The field is private - only methods inside the
//        Person class can read or change it.
//  Q2 (Beginner): Why is console.log(p.#child1) commented out?
//     A: Uncommented it throws a SyntaxError - private fields
//        cannot be accessed from outside the class.
//  Q3 (Intermediate): What is the difference between
//     getChild1()/setChild1() and public fields?
//     A: Methods are CONTROLLED access: the class can decide
//        what to return and can validate or refuse changes.
//        A public field can be read and overwritten by anyone.
//  Q4 (Intermediate): Is # the same as the _ naming
//     convention?
//     A: No. _ is only a convention that other developers
//        agree to respect; the property is still readable.
//        # is enforced by the JavaScript engine itself.
//  Q5 (Senior SDET): Why keep fields private in automation
//     code?
//     A: So test data, passwords, tokens and internal state
//        cannot be accidentally changed or leaked into logs,
//        reports or git history. Classes expose only safe
//        methods (getRole, login), which keeps framework
//        architecture clean and maintainable.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a Locker class with private #code and a method
//       open(guess) that prints "unlocked" when the guess is
//       correct.
//    2. Add a setter to the Person class called setChild2 and
//       change "Jenny" to "Jenifer" - then print it with a
//       new getChild2().
//    3. Write console.log(p.#child1) in a scratch file and
//       run it - read the SyntaxError message.
//  2 MEDIUM:
//    4. Create a BankAccount with private #balance, deposit()
//       and withdraw() methods that refuse to go below zero.
//    5. Build a Robot class with private #battery (0-100),
//       getBattery(), and charge(amount) that never lets the
//       battery exceed 100.
//  1 HARD:
//    6. Build a TestSession class with private #token and
//       #expiresAt. Only isTokenValid() may check the token;
//       setToken(newToken, oldToken) requires the old token -
//       exactly like Example 5's changePin pattern.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. p.#child1 outside the class causes:
//     a) undefined   b) SyntaxError   c) null          -> b
//  2. After p.setChild1("VIRAD"), p.getChild1() prints:
//     a) Vrad   b) VIRAD   c) Jenny                    -> b
//  3. Which child of p can never be changed from outside?
//     a) #child1   b) #child2   c) name                -> b
//  4. this.name is:
//     a) private   b) protected   c) public            -> c
//  5. The setter's job is to:
//     a) print the field   b) safely CHANGE the private
//     field   c) delete the object                      -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Page Objects (Playwright/Cypress): locators and internal
//    state live in # fields; tests interact only through
//    public methods - the page's private details cannot be
//    broken or misused by tests.
//  * API test clients: private #apiKey / #token; tests call
//    getAuthHeader() and the raw secret never reaches logs.
//  * Fixtures / test data builders: private fields with
//    getters keep test data consistent and read-only.
//  * Browser session helpers: private tokens and cookies
//    mirror the Person pattern - set them through controlled
//    methods (setRole with isAdmin is the same idea as
//    role-based permission checks in automation).
//  * Reports (Allure/HTML): private fields keep passwords and
//    tokens out of failure screenshots and logs.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Encapsulation = data is private, access goes through
//    methods.
//  * #field = private (inside the class only); plain field =
//    public.
//  * getChild1() = read; setChild1() = change - the two
//    doors the class opens for the outside world.
//  * A field with NO getter/setter (#child2) is invisible and
//    unchangeable from outside - least privilege.
//  * p.#child1 outside the class = SyntaxError. No workaround
//    exists (unlike _convention which is not real privacy).
//  * Setters can validate (reject short names) and require
//    permission (old PIN / isAdmin flag).
//  * Original file output: Vrad, then VIRAD.
//  * Real use: page objects, auth tokens, test data builders,
//    session helpers - hide secrets, expose safe methods.
// =============================================================
