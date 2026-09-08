// =============================================================
//  TOPIC: PUBLIC / PRIVATE / PROTECTED (213)
//  Visibility modifiers control WHO can access a class member:
//    public    - anyone can access (the default).
//    private   - ONLY inside the same class.
//    protected - inside the class AND its subclasses.
//  In this APIClient: baseURL is public (anyone reads it),
//  apiKey is private (only APIClient itself), timeout is
//  protected (APIClient and its subclass UserAPIClient).
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class APIClient{
    public baseURL: string;
    private apiKey: string;
    protected timeout: number;

    constructor(baseURL: string, apiKey: string, timeout: number) {
        this.baseURL = baseURL;
        this.apiKey = apiKey;
        this.timeout = timeout;
    }

    private getAuthHeader(): string {
        return "Bearer " + this.apiKey;
    }

    public sendRequest(path: string): void {
        console.log("GET " + this.baseURL + path);
        console.log("Auth: " + this.getAuthHeader());
        console.log("Timeout: " + this.timeout + "ms");
    }
}

class UserAPIClient extends APIClient {

    getUsers(): void {
        console.log("Fetching users (timeout: " + this.timeout + "ms)");
        console.log("URL: " + this.baseURL + "/users");
    }

}
let client = new APIClient("https://api.staging.com", "key_secret_123", 5000);
console.log("Base URL:", client.baseURL);
client.sendRequest("/health");

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class APIClient {
//    public baseURL: string;      <- accessible EVERYWHERE
//    private apiKey: string;      <- ONLY inside APIClient
//    protected timeout: number;   <- APIClient + subclasses
//    - Three FIELDS with three different visibility levels.
//
//  constructor(baseURL, apiKey, timeout) { ... }
//    - Receives all three values and stores them. The
//      constructor itself is public by default (needed for
//      `new APIClient(...)`).
//
//  private getAuthHeader(): string {
//      return "Bearer " + this.apiKey;
//  }
//    - A PRIVATE METHOD: only APIClient's own methods may call
//      it. Outside code cannot see the auth header logic - a
//      good hiding place for secrets handling.
//
//  public sendRequest(path: string): void { ... }
//    - A PUBLIC METHOD - the intended way to use the client.
//    - It reads this.baseURL (public field), calls the private
//      getAuthHeader(), and reads this.timeout.
//
//  class UserAPIClient extends APIClient {
//    getUsers(): void { ... this.timeout ... this.baseURL ...
//    }
//  }
//    - A SUBCLASS of APIClient.
//    - It can read this.timeout because timeout is PROTECTED
//      (subclasses inherit protected members).
//    - It can read this.baseURL because baseURL is public.
//    - It CANNOT read this.apiKey - private members are NOT
//      inherited/visible to subclasses.
//
//  let client = new APIClient("https://api.staging.com",
//  "key_secret_123", 5000);
//    - Creates the client with the staging URL, a secret key
//      and a 5000ms timeout.
//
//  console.log("Base URL:", client.baseURL);
//    -> Base URL: https://api.staging.com   (public - OK)
//  client.sendRequest("/health");
//    -> GET https://api.staging.com/health
//    -> Auth: Bearer key_secret_123
//    -> Timeout: 5000ms
//
//  Expected output:
//    Base URL: https://api.staging.com
//    GET https://api.staging.com/health
//    Auth: Bearer key_secret_123
//    Timeout: 5000ms
//
//  WHAT IS BLOCKED (compile errors):
//    client.apiKey            - private, outside the class
//    client.getAuthHeader()   - private method
//    client.timeout           - protected, outside the class
//    (UserAPIClient could read timeout, but NOT apiKey)
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A BANK VAULT with three levels:
//    public    = the LOBBY - anyone can walk in (baseURL).
//    private   = the VAULT - only bank employees inside the
//                bank can enter (apiKey).
//    protected = the STAFF ROOM - bank employees AND their
//                managers' teams can enter (timeout).
//  The vault key (apiKey) never leaves the bank; the staff
//  room is shared with sub-teams; the lobby is open to all.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: the SAME rules on simpler classes
class BankAccount {
    public holder: string;
    private balance: number;
    constructor(holder: string, openingBalance: number) {
        this.holder = holder;
        this.balance = openingBalance;
    }
    public deposit(amount: number): void {
        this.balance = this.balance + amount;
    }
    public getBalance(): number {
        return this.balance;   // read via a public method
    }
}
const acc = new BankAccount("Madhu", 1000);
console.log(acc.holder);            // -> Madhu (public)
acc.deposit(500);
console.log(acc.getBalance());      // -> 1500 (via method)
// acc.balance = 999999;  // ERROR - private, compile-time

// Example 2: protected member used inside a SUBCLASS
class Vehicle {
    protected speed: number = 0;
    public accelerate(by: number): void {
        this.speed = this.speed + by;
    }
}
class Car extends Vehicle {
    showSpeed(): void {
        console.log("Speed: " + this.speed + " km/h");
    }
}
const car = new Car();
car.accelerate(60);
car.showSpeed();            // -> Speed: 60 km/h
// car.speed = 100;  // ERROR - protected, outside the class

// Example 3: private method as an internal HELPER
class ReportGenerator {
    private formatLine(text: string): string {
        return ">> " + text;
    }
    public printReport(title: string): void {
        console.log(this.formatLine(title));
        console.log(this.formatLine("Generated at " + new Date().toISOString()));
    }
}
const report = new ReportGenerator();
report.printReport("Smoke Suite Results");
// -> >> Smoke Suite Results
// -> >> Generated at <timestamp>
// report.formatLine("x");  // ERROR - private method

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: THREE-level access in one class - what each level
// can do
class AccessDemo {
    public a: string = "public-a";
    private b: string = "private-b";
    protected c: string = "protected-c";
    public showAll(): void {
        console.log(this.a + " | " + this.b + " | " + this.c);
        // Inside the class: ALL three are visible.
    }
}
class AccessChild extends AccessDemo {
    showInherited(): void {
        console.log("Child sees a: " + this.a);   // public
        console.log("Child sees c: " + this.c);   // protected
        // console.log(this.b);  // ERROR - private to parent
    }
}
const demo = new AccessDemo();
demo.showAll();
// -> public-a | private-b | protected-c
const child = new AccessChild();
child.showInherited();
// -> Child sees a: public-a
// -> Child sees c: protected-c

// Example 5: the API-CLIENT pattern done properly - expose a
// public method, hide the secret
class SecureClient {
    private token: string;
    public baseURL: string;
    constructor(baseURL: string, token: string) {
        this.baseURL = baseURL;
        this.token = token;
    }
    private authHeaders(): string {
        return "Authorization: Bearer " + this.token;
    }
    public get(path: string): void {
        console.log("GET " + this.baseURL + path);
        console.log(this.authHeaders());
    }
}
const secure = new SecureClient("https://api.app.com", "tok_123");
secure.get("/me");
// -> GET https://api.app.com/me
// -> Authorization: Bearer tok_123
// The token itself is never exposed as a public field.

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: an SDET framework hierarchy - BaseAPIClient keeps
// secrets private, shares helpers via protected, and subclasses
// add endpoints
class BaseAPIClient {
    public baseURL: string;
    private apiKey: string;
    protected defaultTimeout: number;
    constructor(baseURL: string, apiKey: string, defaultTimeout: number) {
        this.baseURL = baseURL;
        this.apiKey = apiKey;
        this.defaultTimeout = defaultTimeout;
    }
    private buildAuthHeader(): string {
        return "Bearer " + this.apiKey;
    }
    protected logRequest(method: string, path: string): void {
        console.log("[" + method + "] " + this.baseURL + path);
        console.log("Auth: " + this.buildAuthHeader());
        console.log("Timeout: " + this.defaultTimeout + "ms");
    }
    public request(method: string, path: string): void {
        this.logRequest(method, path);
        console.log("-> 200 OK");
    }
}
class UserClient extends BaseAPIClient {
    constructor() {
        super("https://api.staging.com", "secret_abc", 3000);
    }
    getUsers(): void {
        this.logRequest("GET", "/users");   // protected - OK
        console.log("-> 200 OK [user list]");
    }
    // this.buildAuthHeader() would be an ERROR here -
    // private to BaseAPIClient.
}
const users = new UserClient();
users.getUsers();
// -> [GET] https://api.staging.com/users
// -> Auth: Bearer secret_abc
// -> Timeout: 3000ms
// -> 200 OK [user list]
users.request("GET", "/health");
// -> [GET] https://api.staging.com/health
// -> Auth: Bearer secret_abc
// -> Timeout: 3000ms
// -> 200 OK
// Subclasses reuse protected helpers; the apiKey never leaks.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking private hides data at RUNTIME.
//     private is compile-time only. The compiled JavaScript
//     has plain properties (client.apiKey still exists). For
//     real runtime privacy use #private fields (ES2022) or
//     closures.
//  MISTAKE 2: accessing private members from a SUBCLASS.
//     UserAPIClient CANNOT read this.apiKey - private members
//     belong to the declaring class only. Use protected if
//     subclasses need it.
//  MISTAKE 3: accessing protected members from OUTSIDE.
//     client.timeout fails outside the class hierarchy -
//     protected is not public.
//  MISTAKE 4: forgetting the visibility on methods.
//     Methods take modifiers too: private getAuthHeader()
//     cannot be called from outside, exactly like fields.
//  MISTAKE 5: making everything public for convenience.
//     A leaked apiKey field invites accidental misuse. Hide
//     secrets (private) and expose safe operations (public
//     methods) - that is encapsulation.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Default to PRIVATE for data that must not change or leak
//    (apiKey, token, balance).
//  * Use PROTECTED for helpers subclasses should reuse
//    (logRequest, navigate).
//  * Keep PUBLIC surface small and intentional (sendRequest,
//    getBalance) - it becomes your class's API contract.
//  * Read private data through public METHODS (getters) so
//    validation and logging stay centralised.
//  * Remember: these are compile-time rules - pair with
//    #private or module boundaries for runtime protection of
//    true secrets.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept        | TypeScript (TS)     | Java            |
//  |----------------|---------------------|-----------------|
//  | Public         | public x            | public x        |
//  | Private        | private x           | private x       |
//  | Protected      | protected x         | protected x     |
//  | Default        | public              | package-private |
//  | Runtime        | erased (compile only)| enforced by JVM |
//
//  Similarities: identical keywords and near-identical
//  semantics - private is class-only, protected reaches
//  subclasses, public is open.
//  Differences: Java enforces visibility AT RUNTIME (the JVM
//  checks); TypeScript erases modifiers - compiled JS has no
//  access control. Java's DEFAULT (no keyword) is package-
//  private; TypeScript's default is public. Java has no
//  runtime-visible difference between private/protected beyond
//  reflection; TS offers # for real runtime privacy.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is the difference between private and
//     protected?
//     A: private members are visible ONLY inside the declaring
//        class. protected members are also visible inside
//        SUBCLASSES.
//  Q2 (Beginner): What does this file print?
//     A: Base URL: https://api.staging.com / GET https://
//        api.staging.com/health / Auth: Bearer key_secret_123 /
//        Timeout: 5000ms.
//  Q3 (Intermediate): Can UserAPIClient read this.apiKey?
//     A: No - apiKey is private to APIClient. It CAN read
//        timeout (protected) and baseURL (public).
//  Q4 (Intermediate): Is private enforced at runtime?
//     A: No - only at compile time. The emitted JavaScript has
//        no access control. Use #private fields for runtime
//        privacy.
//  Q5 (Senior SDET): How should an API client framework use
//     visibility?
//     A: Secrets (tokens, keys) private; shared request
//     helpers protected for subclasses; a small public surface
//     (request/get/post). Tests then cannot accidentally read
//     or log credentials - encapsulation turns misuse into
//     compile errors.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's output, then run it.
//    2. Try reading client.timeout OUTSIDE the class in a
//       comment and note the error.
//    3. Create a BankAccount (Example 1) and deposit/read via
//       methods only.
//  2 MEDIUM:
//    4. Add a protected log method to APIClient and call it
//       from UserAPIClient.getUsers().
//    5. Build the AccessDemo hierarchy (Example 4) and confirm
//       which members each level can read.
//  1 HARD:
//    6. Build the BaseAPIClient framework (Example 6) with a
//       THIRD subclass (AdminClient) that uses protected
//       helpers, then add a #-private field and confirm it is
//       truly hidden at runtime.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. private members are visible:
//     a) everywhere   b) only in the declaring class
//     c) in subclasses too                             -> b
//  2. protected members are visible in:
//     a) the class and its subclasses   b) everywhere
//     c) only the class itself                        -> a
//  3. UserAPIClient CAN read:
//     a) apiKey   b) timeout   c) getAuthHeader()     -> b
//  4. In compiled JavaScript, private modifiers:
//     a) still block access   b) are erased   c) throw
//     errors                                            -> b
//  5. client.baseURL logs because baseURL is:
//     a) private   b) public   c) protected           -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * API client frameworks: apiKey/token private; request
//    helpers protected; small public request surface.
//  * Page objects: locators private, shared navigation
//    protected, page actions public.
//  * Test base classes: setup internals protected so suites
//    can extend; credentials private.
//  * Config loaders: secrets private with public typed
//    getters.
//  * Framework safety: encapsulation prevents tests from
//    mutating framework internals - misuse becomes compile
//    errors.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * public - anyone; private - declaring class only;
//    protected - class + subclasses.
//  * APIClient: baseURL public, apiKey private, timeout
//    protected; getAuthHeader() private.
//  * UserAPIClient can use timeout + baseURL, NOT apiKey.
//  * Compile-time only - erased in JS; # for runtime privacy.
//  * File output: Base URL / GET / Auth / Timeout lines.
//  * Best practice: hide secrets, share via protected helpers,
//    expose a small public API.
// =============================================================
