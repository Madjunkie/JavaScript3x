// =============================================================
//  TOPIC: CLASSES - PRIVATE FIELDS (#) vs PUBLIC (164_Private_Public.js)
//  Private fields (starting with #) are HIDDEN - they can
//  only be used inside the class. Public fields can be read
//  and changed from anywhere.
//  This Credentials class keeps #apiKey private (secret) and
//  `user` public (visible).
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

// Private Fields (#) — Hidden Data
// PUBIC Fields 
let v = 10;
class Credentials {
    #apiKey; // Instance / Class variable
    user;
    constructor(user, key) {
        this.user = user; // public
        this.#apiKey = key;
    }
    // Custom made fuction by us
    pramodgetAuthHeader() {
        return "Bearer " + this.#apiKey;
    }
}
let cred = new Credentials("admin", "scret_key_1234");
// console.log(cred.apiKey); 
// console.log(cred.#apiKey); 
console.log(cred.user);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  // Private Fields (#) — Hidden Data
//  // PUBIC Fields
//    - Teacher's headers. "PUBIC" is a typo for "PUBLIC" -
//      preserved verbatim.
//
//  let v = 10;
//    - A module-level variable - unrelated to the class but
//      visible inside the file (a reminder that classes live
//      in the same file scope).
//
//  class Credentials { ... }
//    - The blueprint.
//
//  #apiKey;   // Instance / Class variable
//  user;
//    - #apiKey is a PRIVATE field: only code INSIDE the
//      class can touch it.
//    - user is a PUBLIC field: anyone can read/change it.
//    - Both are declared but empty until the constructor
//      assigns them.
//
//  constructor(user, key) {
//      this.user = user;    // public
//      this.#apiKey = key;
//  }
//    - Stores user publicly, stores the key privately.
//
//  pramodgetAuthHeader() {
//      return "Bearer " + this.#apiKey;
//  }
//    - A method (custom name from the teacher) that READS
//      the private field and builds an auth header:
//      "Bearer scret_key_1234".
//
//  let cred = new Credentials("admin", "scret_key_1234");
//    - One credentials object.
//
//  // console.log(cred.apiKey);
//  // console.log(cred.#apiKey);
//    - COMMENTED OUT. Both would FAIL:
//        cred.apiKey   -> undefined (no public field named
//                         apiKey exists - the field is #apiKey)
//        cred.#apiKey  -> SyntaxError: Private field
//                         '#apiKey' must be declared in an
//                         enclosing class
//    - This is the whole point: secrets stay hidden.
//
//  console.log(cred.user);
//    - Reads the PUBLIC field:
//      -> admin
//
//  Expected output:
//    admin
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A private field is like the PIN of your bank card: you
//  (the class) know it, but no one else can see it. A public
//  field is like your name on the card - everyone can read
//  it. The method pramodgetAuthHeader() is like the ATM:
//  it uses the PIN for you and gives you a result, without
//  ever showing the PIN.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: private field + public method to read it
class Wallet {
    #money;
    constructor(amount) {
        this.#money = amount;
    }
    showBalance() {
        console.log("Balance: $" + this.#money);
    }
}
const w = new Wallet(100);
w.showBalance();           // -> Balance: $100
// w.#money;               // ERROR - private

// Example 2: public field is freely readable
class Profile {
    constructor(name) {
        this.name = name;
    }
}
const p = new Profile("Madhu");
console.log(p.name);       // -> Madhu
p.name = "Madhu2";         // public fields can be changed
console.log(p.name);       // -> Madhu2

// Example 3: private field CANNOT be read outside
class Code {
    #pin = 1234;
    checkPin(guess) {
        return guess === this.#pin;
    }
}
const c = new Code();
console.log(c.checkPin(1234));   // -> true
console.log(c.checkPin(9999));   // -> false

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: getter/setter pattern - controlled access to a
// private field
class BankAccount {
    #balance;
    constructor(initial) {
        this.#balance = initial;
    }
    getBalance() {
        return this.#balance;
    }
    deposit(amount) {
        this.#balance = this.#balance + amount;
    }
}
const acct = new BankAccount(500);
acct.deposit(150);
console.log(acct.getBalance());   // -> 650

// Example 5: private field with validation - the "fail
// fast" pattern for test data
class Password {
    #value;
    constructor(value) {
        if (value.length < 4) {
            throw new Error("Password too short");
        }
        this.#value = value;
    }
    matches(guess) {
        return guess === this.#value;
    }
}
const pw = new Password("Admin@123");
console.log(pw.matches("Admin@123"));   // -> true
// new Password("abc");                 // would throw

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: the full SDET pattern - credentials object that
// exposes auth helpers but never the raw key
class SecureCredentials {
    #apiKey;
    #apiSecret;
    constructor(user, apiKey, apiSecret) {
        this.user = user;          // public
        this.#apiKey = apiKey;     // private
        this.#apiSecret = apiSecret; // private
    }
    getBasicAuthHeader() {
        return "Basic " + this.user + ":" + this.#apiSecret;
    }
    getBearerHeader() {
        return "Bearer " + this.#apiKey;
    }
}
const secure = new SecureCredentials("admin", "key_789", "secret_xyz");
console.log(secure.user);
// -> admin
console.log(secure.getBearerHeader());
// -> Bearer key_789
console.log(secure.getBasicAuthHeader());
// -> Basic admin:secret_xyz
// console.log(secure.#apiKey);   // SyntaxError - hidden

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: reading cred.#apiKey outside the class.
//     Wrong:  console.log(cred.#apiKey);  // SyntaxError
//     Right:  use the class method that reads it.
//  MISTAKE 2: reading cred.apiKey (no #) expecting the key.
//     Wrong:  console.log(cred.apiKey);  // undefined
//     Right:  the field is #apiKey - private.
//  MISTAKE 3: forgetting to DECLARE the private field.
//     class X { constructor(k){ this.#key = k } }  // ERROR
//     unless #key; is declared in the class body.
//  MISTAKE 4: thinking # makes the field "secure" for
//     secrets in the browser.
//     # is ENFORCED privacy (syntax-level), but anything
//     sent to a server can be read in DevTools - never store
//     real production secrets in client code.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Use # for anything that must not change from outside
//    (keys, tokens, internal state).
//  * Provide methods (getAuthHeader, getBalance) instead of
//    exposing private fields.
//  * Validate input before storing it in a private field.
//  * Keep public fields to a minimum - fewer surprises.
//  * Never hard-code real secrets; use env variables.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  # is JavaScript's version of Java's `private`.
//
//  | Concept        | JavaScript            | Java                       |
//  |----------------|-----------------------|----------------------------|
//  | Private field  | #apiKey               | private String apiKey;     |
//  | Public field   | user (no modifier)    | public String user;        |
//  | Read private   | this.#apiKey (inside) | this.apiKey (inside)       |
//  | Getter method  | getAuthHeader()       | public String getAuth...() |
//  | Outside access | SyntaxError           | compile error              |
//
//  Similarities: both hide fields from outside code, both
//  expose them through methods.
//  Differences: JS uses # syntax; Java uses the private
//  keyword. Java enforces at COMPILE time; JS throws at
//  PARSE time. Java has getters/setters conventions; JS
//  often just uses methods.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does # mean before a field?
//     A: The field is private - only the class itself can
//        read or write it.
//  Q2 (Beginner): Why is cred.apiKey undefined?
//     A: Because the field is #apiKey (private) - there is
//        no public apiKey property on the object.
//  Q3 (Intermediate): How do you access a private field from
//     outside?
//     A: You cannot directly - the class must expose a
//        method (like pramodgetAuthHeader()).
//  Q4 (Intermediate): Is # real security?
//     A: It is enforced privacy at the language level, but
//        client-side secrets are never truly safe - use env
//        variables/server-side storage for real secrets.
//  Q5 (Senior SDET): Why keep API keys private in
//     automation code?
//     A: To prevent accidental leaks into logs, reports, and
//        git history; the class exposes only what tests
//        need (auth headers), never the raw key.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a Vault class with a private #code and a
//       method open(guess) that prints "unlocked" when
//       correct.
//    2. Create a class with a public label and read it from
//       outside.
//    3. Try to read w.#money from Example 1 and note the
//       SyntaxError.
//  2 MEDIUM:
//    4. Create a BankAccount with private #balance, deposit
//       and withdraw methods, and a getBalance().
//    5. Create a Token class with private #token and a
//       header() method returning "Bearer " + token.
//  1 HARD:
//    6. Build a UserSession class with private #username,
//       #token, and #expiresAt; a method isExpired() checks
//       the time; expose only what tests need.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. #apiKey is: a) public  b) private  c) global        -> b
//  2. cred.user prints: a) admin  b) scret_key_1234
//     c) undefined                                        -> a
//  3. cred.#apiKey outside the class causes: a) undefined
//     b) SyntaxError  c) a warning                        -> b
//  4. cred.apiKey (no #) returns: a) the key  b) undefined
//     c) an error                                         -> b
//  5. pramodgetAuthHeader() returns: a) Bearer scret_key_1234
//     b) Bearer admin  c) undefined                       -> a
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * API tests: credentials objects with private keys; tests
//    call getAuthHeader() - the key never appears in logs.
//  * Playwright: auth tokens stored in private fields of
//    session helpers.
//  * Page Objects: private locators/state prevent tests
//    from breaking encapsulation.
//  * CI: secrets come from env variables, never from code.
//  * Reports: private fields keep sensitive data out of
//    Allure/HTML reports.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * #field = private (inside class only); plain field =
//    public.
//  * Outside code cannot read #apiKey (SyntaxError).
//  * cred.apiKey (no #) is undefined - no such field.
//  * Methods (pramodgetAuthHeader) expose safe views of
//    private data.
//  * # is enforced privacy, not real security.
//  * Output of this file: admin.
//  * Real use: auth helpers, token storage, page objects,
//    env-based secrets.
// =============================================================
