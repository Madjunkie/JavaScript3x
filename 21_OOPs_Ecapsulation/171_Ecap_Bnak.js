// =============================================================
//  TOPIC: ENCAPSULATION - PRIVATE DATA + PERMISSION-GUARDED
//  SETTER (171_Ecap_Bnak.js)
//  Encapsulation = keep the data (#balance) hidden and let the
//  outside world reach it ONLY through methods. This bank
//  example goes one step further: even the setter checks WHO
//  is asking (isCashier) before allowing a balance change.
//  Only a cashier may deposit; a normal customer may not.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class ICICI {
    #balance;
    constructor(name, balance) {
        this.#balance = balance;
        this.name = name;
    }

    getBalance() {
        return this.#balance;
    }
    setBalance(balance, isCashier) {
        if (isCashier) {
            this.#balance = balance;
        } else {
            console.log("Not allowed")
        }
    }
}

let pramod = new ICICI("Pramod", 1000);
console.log(pramod.getBalance());
pramod.setBalance(10000000, false);
console.log(pramod.getBalance());

let pramod_father = new ICICI("Pramod", 2000);
console.log(pramod_father.getBalance());
pramod_father.setBalance(300000, true);
console.log(pramod_father.getBalance());

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class ICICI { ... }
//    - A blueprint for a bank account at ICICI.
//
//  #balance;
//    - PRIVATE field: the money is hidden. No outside code
//      can read or write it directly.
//
//  constructor(name, balance) {
//      this.#balance = balance;
//      this.name = name;
//  }
//    - Stores the money privately and the name publicly.
//
//  getBalance() {
//      return this.#balance;
//  }
//    - GETTER: the only safe way to READ the balance.
//
//  setBalance(balance, isCashier) {
//      if (isCashier) {
//          this.#balance = balance;
//      } else {
//          console.log("Not allowed")
//      }
//  }
//    - SETTER with a PERMISSION CHECK: the new balance is
//      stored ONLY when isCashier is true. Otherwise it
//      prints "Not allowed" and the balance stays unchanged.
//    - This is authorization logic INSIDE the setter - a
//      classic real-world guard. (Note: this is still a demo
//      of the pattern; in a real bank the caller would be a
//      logged-in cashier role, not a boolean flag.)
//
//  let pramod = new ICICI("Pramod", 1000);
//    - First account: pramod, balance 1000.
//
//  console.log(pramod.getBalance());
//    - -> 1000
//
//  pramod.setBalance(10000000, false);
//    - pramod is NOT a cashier -> prints "Not allowed";
//      #balance stays 1000.
//
//  console.log(pramod.getBalance());
//    - -> 1000 (proves the balance did NOT change)
//
//  let pramod_father = new ICICI("Pramod", 2000);
//    - Second account: also named "Pramod", balance 2000.
//      (An odd but preserved detail: both accounts have the
//      same customer name; the variable name pramod_father
//      suggests it is meant to be the father.)
//
//  console.log(pramod_father.getBalance());
//    - -> 2000
//
//  pramod_father.setBalance(300000, true);
//    - This account's owner IS a cashier (true) -> the new
//      balance 300000 IS stored. No message is printed when
//      the change is allowed.
//
//  console.log(pramod_father.getBalance());
//    - -> 300000
//
//  Expected output of the original program:
//    1000
//    Not allowed
//    1000
//    2000
//    300000
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A bank does NOT let customers walk into the vault. Only a
//  cashier (an employee with permission) may put money in or
//  take money out.
//  #balance = the vault (nobody outside may touch it).
//  getBalance() = the ATM screen (anyone may look).
//  setBalance() = the vault door (opens ONLY for a cashier).
//  When pramod tries to deposit 10,000,000 without being a
//  cashier, the guard says "Not allowed" and the vault stays
//  exactly as it was. This is why encapsulation protects
//  data: even the CHANGE goes through a check.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: private balance with a simple read-only getter
class PiggyBank {
    #coins;
    constructor(coins) {
        this.#coins = coins;
    }
    getCoins() {
        return this.#coins;
    }
}
const piggy = new PiggyBank(7);
console.log(piggy.getCoins());   // -> 7
// piggy.#coins = 100;           // SyntaxError - private

// Example 2: getter + setter with an "owner only" check
class Diary {
    #secret;
    constructor(secret) {
        this.#secret = secret;
    }
    getSecret() {
        return this.#secret;
    }
    writeSecret(newSecret, isOwner) {
        if (isOwner) {
            this.#secret = newSecret;
            console.log("Diary updated");
        } else {
            console.log("Not allowed - you are not the owner");
        }
    }
}
const diary = new Diary("My first crush");
console.log(diary.getSecret());    // -> My first crush
diary.writeSecret("Hacked!", false);
// -> Not allowed - you are not the owner
console.log(diary.getSecret());    // -> My first crush (safe!)
diary.writeSecret("I love coding", true);
// -> Diary updated
console.log(diary.getSecret());    // -> I love coding

// Example 3: permission flag as a plain boolean - like the
// teacher's isCashier
class Door {
    #isLocked = true;
    getStatus() {
        return this.#isLocked ? "locked" : "open";
    }
    open(key) {
        if (key) {
            this.#isLocked = false;
            console.log("Door opened");
        } else {
            console.log("Not allowed - wrong key");
        }
    }
}
const door = new Door();
console.log(door.getStatus());   // -> locked
door.open(false);                // -> Not allowed - wrong key
console.log(door.getStatus());   // -> locked
door.open(true);                 // -> Door opened
console.log(door.getStatus());   // -> open

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a more realistic guard - the role is a STRING
// ("cashier" / "customer"), checked with ===. This is the
// pattern real frameworks use: role-based permission.
class BankAccount {
    #balance;
    constructor(name, balance) {
        this.name = name;
        this.#balance = balance;
    }
    getBalance() {
        return this.#balance;
    }
    setBalance(newBalance, role) {
        if (role === "cashier") {
            this.#balance = newBalance;
            console.log("Balance updated by cashier");
        } else {
            console.log("Not allowed - role is " + role);
        }
    }
}
const acct1 = new BankAccount("Ram", 500);
console.log(acct1.getBalance());           // -> 500
acct1.setBalance(9000, "customer");        // -> Not allowed - role is customer
console.log(acct1.getBalance());           // -> 500 (unchanged)
acct1.setBalance(9000, "cashier");         // -> Balance updated by cashier
console.log(acct1.getBalance());           // -> 9000

// Example 5: validation INSIDE the setter - negative deposits
// are rejected even by a cashier
class SafeBox {
    #amount;
    constructor(amount) {
        this.#amount = amount;
    }
    getAmount() {
        return this.#amount;
    }
    setAmount(newAmount, isManager) {
        if (!isManager) {
            console.log("Not allowed - manager only");
            return;
        }
        if (newAmount < 0) {
            console.log("Negative amount rejected");
            return;
        }
        this.#amount = newAmount;
        console.log("Amount set to " + newAmount);
    }
}
const safe = new SafeBox(100);
console.log(safe.getAmount());           // -> 100
safe.setAmount(50, false);               // -> Not allowed - manager only
console.log(safe.getAmount());           // -> 100
safe.setAmount(-5, true);                // -> Negative amount rejected
console.log(safe.getAmount());           // -> 100
safe.setAmount(250, true);               // -> Amount set to 250
console.log(safe.getAmount());           // -> 250

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: the full SDET pattern - a TestEnvironment whose
// private #apiKey can only be rotated by an ADMIN role, while
// every test can still READ the key through getApiKey().
// This is exactly how framework config classes protect
// secrets: reads are free, writes require permission.
class TestEnvironment {
    #apiKey;
    #envName;
    constructor(envName, apiKey) {
        this.#envName = envName;
        this.#apiKey = apiKey;
    }
    getEnvName() {
        return this.#envName;
    }
    getApiKey() {
        return this.#apiKey;
    }
    rotateApiKey(newKey, role) {
        if (role !== "ADMIN") {
            console.log("Not allowed - only ADMIN can rotate the key");
            return;
        }
        if (newKey.length < 8) {
            console.log("New key too short - rejected");
            return;
        }
        this.#apiKey = newKey;
        console.log("API key rotated for " + this.#envName);
    }
}
const env = new TestEnvironment("staging", "old-secret-123");
console.log(env.getEnvName());            // -> staging
console.log(env.getApiKey());             // -> old-secret-123
env.rotateApiKey("new-secret-456", "QA"); // -> Not allowed - only ADMIN can rotate the key
console.log(env.getApiKey());             // -> old-secret-123 (unchanged)
env.rotateApiKey("short", "ADMIN");       // -> New key too short - rejected
console.log(env.getApiKey());             // -> old-secret-123 (unchanged)
env.rotateApiKey("new-secret-456", "ADMIN"); // -> API key rotated for staging
console.log(env.getApiKey());             // -> new-secret-456
// console.log(env.#apiKey);              // SyntaxError - private

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: reading pramod.#balance outside the class.
//     Wrong:  console.log(pramod.#balance);  // SyntaxError
//     Right:  console.log(pramod.getBalance());
//  MISTAKE 2: calling setBalance without the permission flag.
//     Wrong:  pramod.setBalance(5000);
//             // isCashier is undefined -> "Not allowed"
//     Right:  pramod.setBalance(5000, true);  // as cashier
//  MISTAKE 3: checking the flag the wrong way round.
//     Wrong:  if (!isCashier) { this.#balance = balance }
//             // the customer is the one allowed to change!
//     Right:  if (isCashier) { this.#balance = balance }
//  MISTAKE 4: forgetting the # in the declaration but using
//     it in the constructor.
//     Wrong:  class A { constructor(v){ this.#v = v } }
//             // SyntaxError: #v must be declared first
//     Right:  class A { #v; constructor(v){ this.#v = v } }
//  MISTAKE 5: thinking the boolean flag is real security.
//     A caller can pass true just like that. In a real
//     system the role comes from a verified login/session,
//     never from a caller-supplied boolean. The class shows
//     the PATTERN; production uses a trusted role.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Keep money / secrets / state private (#) and expose them
//    only through methods.
//  * Validate AND authorize inside the setter: who is allowed
//    to change this, and is the new value valid?
//  * Fail with a clear message ("Not allowed") and LEAVE the
//    field unchanged when the guard rejects the call.
//  * Prefer a role STRING ("cashier") over a raw boolean when
//    several roles exist - it scales and reads better.
//  * Never trust a caller-supplied boolean in real security
//    contexts - derive permission from the authenticated
//    session.
//  * Keep the getter free (anyone may read) and the setter
//    guarded (only privileged roles may write).
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  This guarded-setter design maps to Java's classic
//  encapsulation style.
//
//  | Concept          | JavaScript                  | Java                              |
//  |------------------|-----------------------------|-----------------------------------|
//  | Private field    | #balance                    | private double balance;           |
//  | Getter           | getBalance() { ... }        | public double getBalance() {...}  |
//  | Setter           | setBalance(b, isCashier)    | public void setBalance(double b)  |
//  | Guard            | if (isCashier) { ... }      | if (isCashier) { ... }            |
//  | Outside access   | SyntaxError (parse)         | compile error                     |
//  | Boolean flag     | isCashier (dynamic)         | boolean isCashier (typed)         |
//
//  Similarities: both hide the field with a private modifier,
//  both use getX()/setX() conventions, both place the
//  authorization check inside the setter.
//  Differences: Java writes `private double balance;` (keyword
//  + type); JS writes `#balance;`. Java rejects the mistake
//  at COMPILE time; JS throws when the file is LOADED. Java
//  setter parameters are typed (double, boolean); JS accepts
//  any value, so JS needs manual type/validation checks.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does setBalance(balance, isCashier)
//     do when isCashier is false?
//     A: It prints "Not allowed" and the #balance stays
//        exactly as it was.
//  Q2 (Beginner): Why is #balance private?
//     A: So no code outside the class can read or change the
//        money directly - every access goes through methods.
//  Q3 (Intermediate): Why does the second account's balance
//     change while the first one does not?
//     A: Because setBalance only stores the new value when
//        isCashier is true. pramod passed false (blocked);
//        pramod_father passed true (allowed).
//  Q4 (Intermediate): What is the difference between a getter
//     and a guarded setter?
//     A: A getter only READS (no risk). A guarded setter
//        WRITES - so it checks permission and validity first,
//        and refuses unsafe changes.
//  Q5 (Senior SDET): Why should a setter contain permission
//     logic, and what is its automation value?
//     A: The class then guarantees its own rules - no caller
//        can accidentally corrupt the state. In framework
//        design this means config/secrets classes (like the
//        TestEnvironment example) can hand out read access to
//        every test while restricting writes to an ADMIN
//        role. That keeps the framework safe and consistent.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a SafetyDepositBox class with private #code
//       and open(guess) that prints "unlocked" when correct.
//    2. Change the teacher's ICICI demo: call
//       pramod.setBalance(5000, true) and predict the new
//       output before running it.
//    3. In a scratch file write console.log(pramod.#balance)
//       and run it - read the SyntaxError message.
//  2 MEDIUM:
//    4. Build a PetrolPump class with private #litres, and a
//       fill(litres, isAttendant) method that only allows
//       positive amounts and only when isAttendant is true.
//    5. Upgrade BankAccount (Example 4) so cashiers may only
//       change the balance by up to 1000 per call.
//  1 HARD:
//    6. Build an ApiConfig class with private #baseUrl,
//       #apiKey, #timeout. Only a method configure(newConfig,
//       role) may change all three at once; it validates the
//       URL format and rejects any change when role is not
//       "ADMIN".
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. pramod.setBalance(10000000, false) results in:
//     a) balance becomes 10000000   b) prints "Not allowed"
//     c) an exception                                        -> b
//  2. The final output of pramod_father.getBalance() is:
//     a) 2000   b) 300000   c) 1000                         -> b
//  3. #balance can be read directly:
//     a) from anywhere   b) only inside the class   c) never  -> b
//  4. The guard in setBalance checks:
//     a) the name   b) the isCashier flag   c) the bank     -> b
//  5. getBalance() is called a:
//     a) setter   b) constructor   c) getter                -> c
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Framework config classes: private #apiKey / #token with
//    role-guarded setters - tests may READ the key, only
//    ADMIN code may rotate it (TestEnvironment example).
//  * Role-based permission testing: this class is a small
//    model of exactly what SDETs verify - a normal user must
//    be denied, a privileged user must be allowed. The same
//    if/else shape appears in API permission tests.
//  * Page Objects (Playwright/Cypress/Selenium): private
//    state and guarded methods; tests cannot accidentally
//    corrupt internal page state.
//  * Test data builders / fixtures: private fields with
//    getters keep data consistent; builders decide what may
//    change and how.
//  * API clients: private base URL, key and headers - the
//    caller supplies the role once (e.g., an admin client),
//    and every guarded method checks it.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Encapsulation = data hidden (#) + methods as the only
//    doors.
//  * #balance = private; this.name = public.
//  * getBalance() reads; setBalance(balance, isCashier)
//    changes ONLY when isCashier is true.
//  * A rejected setter prints "Not allowed" and leaves the
//    field UNCHANGED - the second getBalance() proves it.
//  * Two accounts: pramod (1000, blocked) and pramod_father
//    (2000 -> 300000, allowed as cashier).
//  * A boolean flag is a PATTERN demo, not real security -
//    production derives roles from a trusted session.
//  * Original file output: 1000, Not allowed, 1000, 2000,
//    300000.
//  * Real use: guarded config/secrets classes, permission
//    testing, page objects with protected state.
// =============================================================
