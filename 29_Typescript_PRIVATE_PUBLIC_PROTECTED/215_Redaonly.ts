// =============================================================
//  TOPIC: PRIVATE + READONLY CLASS FIELDS (215)
//  Combining two modifiers on class fields:
//    private  - only the class itself can read/write it.
//    readonly - the value is set ONCE (in the constructor) and
//               can never be reassigned.
//  PlaywrightConfig locks its three settings (baseURL,
//  timeout, retries) as private readonly - the config is set
//  at creation and immutable afterwards. The only way to read
//  it is the public showConfig() method.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class PlaywrightConfig {
    private readonly baseURL: string;
    private readonly timeout: number;
    private readonly retries: number;

    constructor(url: string, timeout: number, retries: number) {
        this.baseURL = url;
        this.timeout = timeout;
        this.retries = retries;
    }
    showConfig(): void {
        console.log("URL: " + this.baseURL);
        console.log("Timeout: " + this.timeout + "ms");
        console.log("Retries: " + this.retries);
    }
}

let config = new PlaywrightConfig("https://staging.app.com", 30000, 2);
config.showConfig();

// config.baseURL = "https://other.com";

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class PlaywrightConfig {
//    private readonly baseURL: string;
//    private readonly timeout: number;
//    private readonly retries: number;
//    - THREE fields, each with BOTH modifiers:
//        private  -> only PlaywrightConfig may touch them.
//        readonly -> each is assigned exactly ONCE - in the
//                    constructor - and never again.
//    - Order of modifiers does not matter (private readonly
//      and readonly private are the same).
//
//  constructor(url: string, timeout: number, retries: number) {
//      this.baseURL = url;
//      this.timeout = timeout;
//      this.retries = retries;
//  }
//    - The ONE allowed assignment for readonly fields happens
//      here, using the constructor arguments.
//    - After this, reassigning any of the three is a compile
//      error.
//
//  showConfig(): void { ... }
//    - A PUBLIC method - the sanctioned way to READ the locked
//      values (since the fields themselves are private).
//
//  let config = new PlaywrightConfig(
//      "https://staging.app.com", 30000, 2);
//    - Creates the config: URL staging, timeout 30000ms,
//      retries 2.
//
//  config.showConfig();
//    -> URL: https://staging.app.com
//    -> Timeout: 30000ms
//    -> Retries: 2
//
//  // config.baseURL = "https://other.com";
//    - The teacher's commented-out warning: this reassignment
//      would be a COMPILE ERROR for TWO reasons:
//        1. baseURL is private  - outside code cannot touch it.
//        2. baseURL is readonly - even inside, it cannot be
//           reassigned after the constructor.
//
//  Expected output:
//    URL: https://staging.app.com
//    Timeout: 30000ms
//    Retries: 2
//
//  WHY private readonly? A config must be TRUSTWORTHY: tests
//  read it, but nothing may silently change the environment
//  mid-run. Locking the fields makes accidental mutation
//  impossible at compile time.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A GYM LOCKER with a fixed combination: the combination is
//  set when the locker is made, and only the locker's owner
//  knows it. Nobody can walk up and change the combination
//  later - the locker is locked for life.
//  The config is the locker: its values are set once at
//  creation (readonly), and only the config itself can even
//  look at them (private). Everyone else must ask politely
//  through showConfig().
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: reading the values through the public method -
// the ONLY legal way from outside
const prodConfig = new PlaywrightConfig("https://app.com", 60000, 3);
prodConfig.showConfig();
// -> URL: https://app.com
// -> Timeout: 60000ms
// -> Retries: 3

// Example 2: a class with a READONLY id but a MUTABLE state -
// the common "identity fixed, state changes" pattern
class TestRun {
    private readonly runId: string;
    private status: string;
    constructor(runId: string) {
        this.runId = runId;
        this.status = "PENDING";
    }
    start(): void {
        this.status = "RUNNING";   // status may change
    }
    finish(): void {
        this.status = "DONE";
    }
    report(): void {
        console.log("Run " + this.runId + " is " + this.status);
    }
}
const run = new TestRun("RUN-001");
run.start();
run.report();      // -> Run RUN-001 is RUNNING
run.finish();
run.report();      // -> Run RUN-001 is DONE
// run.runId = "RUN-999";  // ERROR - readonly

// Example 3: a class method that USES the readonly values in
// logic - they are safe because they never change
class TimeoutPolicy {
    private readonly maxMs: number;
    private readonly retries: number;
    constructor(maxMs: number, retries: number) {
        this.maxMs = maxMs;
        this.retries = retries;
    }
    shouldRetry(attempt: number, elapsedMs: number): boolean {
        const withinTime = elapsedMs < this.maxMs;
        const attemptsLeft = attempt <= this.retries;
        return withinTime && attemptsLeft;
    }
}
const policy = new TimeoutPolicy(30000, 2);
console.log(policy.shouldRetry(1, 5000));   // -> true
console.log(policy.shouldRetry(3, 5000));   // -> false (too many retries)
console.log(policy.shouldRetry(1, 40000));  // -> false (too slow)

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: readonly + private with GETTERS - controlled read
// access with no write access
class ApiConfig {
    private readonly baseURL: string;
    private readonly apiKey: string;
    constructor(baseURL: string, apiKey: string) {
        this.baseURL = baseURL;
        this.apiKey = apiKey;
    }
    get url(): string {
        return this.baseURL;
    }
    // expose the key only masked - the raw key stays hidden
    get maskedKey(): string {
        return this.apiKey.slice(0, 3) + "****";
    }
}
const apiConfig = new ApiConfig("https://staging.api.com", "sk_secret_99");
console.log(apiConfig.url);            // -> https://staging.api.com
console.log(apiConfig.maskedKey);      // -> sk_****
// apiConfig.apiKey = "hacked";  // ERROR - private + readonly

// Example 5: parameter PROPERTIES - the concise professional
// way to declare private readonly fields
class RunnerBrowserConfig {
    constructor(
        private readonly browserName: string,
        private readonly headless: boolean,
        private readonly viewport: string
    ) {
        // no body needed - TS declares the fields AND assigns
        // them from the parameters automatically
    }
    describe(): void {
        console.log(
            this.browserName + " headless=" + this.headless +
            " viewport=" + this.viewport
        );
    }
}
const browserCfg = new RunnerBrowserConfig("chrome", true, "1920x1080");
browserCfg.describe();
// -> chrome headless=true viewport=1920x1080
// public/private/protected/readonly in the constructor
// parameters create the field + assignment in one line.

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: an immutable framework CONFIG with typed getters
// and a validation in the constructor - the full SDET pattern
class SuiteConfig {
    private readonly baseURL: string;
    private readonly browser: string;
    private readonly timeoutMs: number;
    private readonly retries: number;
    private readonly headless: boolean;
    constructor(
        baseURL: string,
        browser: string,
        timeoutMs: number,
        retries: number,
        headless: boolean
    ) {
        if (timeoutMs <= 0) {
            throw new Error("timeoutMs must be positive");
        }
        if (retries < 0) {
            throw new Error("retries cannot be negative");
        }
        this.baseURL = baseURL;
        this.browser = browser;
        this.timeoutMs = timeoutMs;
        this.retries = retries;
        this.headless = headless;
    }
    // typed public getters - read-only access to every knob
    getUrl(): string { return this.baseURL; }
    getBrowser(): string { return this.browser; }
    getTimeoutMs(): number { return this.timeoutMs; }
    getRetries(): number { return this.retries; }
    isHeadless(): boolean { return this.headless; }
    describe(): void {
        console.log(
            "Suite on " + this.baseURL + " | " + this.browser +
            " | timeout " + this.timeoutMs + "ms | retries " +
            this.retries + " | headless " + this.headless
        );
    }
}
const suite = new SuiteConfig("https://staging.app.com", "firefox", 30000, 2, true);
suite.describe();
// -> Suite on https://staging.app.com | firefox | timeout
//    30000ms | retries 2 | headless true
console.log("Timeout used by retry logic: " + suite.getTimeoutMs());
// -> Timeout used by retry logic: 30000
// Invalid configs fail AT CREATION (constructor validation),
// and no test can mutate the config afterwards.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking readonly means "never assigned".
//     It means assigned ONCE - the constructor assignment is
//     exactly where it happens. Only LATER reassignments are
//     errors.
//  MISTAKE 2: forgetting that private blocks reading too.
//     config.baseURL is an error even for READING - private
//     hides the field entirely. Use showConfig()/getters.
//  MISTAKE 3: reassigning a readonly field in a METHOD.
//     this.timeout = 999 inside showConfig() is a compile
//     error - only the constructor may assign.
//  MISTAKE 4: assuming readonly is runtime protection.
//     Like private, it is compile-time only. The compiled JS
//     property can still be written (config.baseURL = "x"
//     works at runtime) - the compiler just stops you from
//     writing that bug.
//  MISTAKE 5: declaring the fields but never assigning them.
//     A readonly field MUST be assigned in the constructor
//     (or at declaration) - otherwise TS errors "never
//     assigned".
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Mark configuration fields private readonly: set once,
//    read via getters/showConfig(), never mutated.
//  * Validate inputs in the CONSTRUCTOR so bad configs fail at
//    creation, not mid-run.
//  * Expose getters (getTimeoutMs()) instead of public fields
//    - read access without write access.
//  * Use parameter properties (constructor(private readonly
//    x: string)) to skip boilerplate.
//  * Combine with # (ECMAScript private) when you also need
//    runtime privacy for true secrets.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept          | TypeScript               | Java         |
//  |------------------|--------------------------|--------------|
//  | Fixed field      | private readonly x       | private final x |
//  | Set once in      | constructor              | constructor  |
//  | Read access      | getter method            | getter method |
//  | Enforced         | compile time only        | compile + runtime |
//
//  Similarities: private final (Java) maps 1:1 to private
//  readonly (TS) - assign once in the constructor, never
//  again; both expose getters.
//  Differences: Java's final is enforced by the JVM at
//  runtime too; TS readonly is erased. Java fields need
//  explicit types everywhere; TS infers. Java constructor
//  parameters do not auto-create fields; TS parameter
//  properties do.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What do private and readonly each do here?
//     A: private - only the class can access the field.
//        readonly - the field is assigned once (constructor)
//        and cannot be reassigned.
//  Q2 (Beginner): What does this file print?
//     A: URL: https://staging.app.com / Timeout: 30000ms /
//        Retries: 2.
//  Q3 (Intermediate): Why would config.baseURL =
//     "https://other.com" fail twice over?
//     A: baseURL is private (outside code cannot touch it)
//        AND readonly (no reassignment after construction).
//  Q4 (Intermediate): Is the lock effective at runtime?
//     A: No - both modifiers are compile-time only. Runtime
//        privacy needs #private fields.
//  Q5 (Senior SDET): Why make framework config immutable?
//     A: Tests must trust the environment they run in. An
//     immutable config means no test, helper or reporter can
//     silently switch baseURL mid-run; validation at
//     construction catches bad values immediately; getters
//     give controlled reads. This is the standard pattern for
//     Playwright-style framework configuration.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's output, then run it.
//    2. Create a second PlaywrightConfig (headless prod-style
//       values) and call showConfig().
//    3. Uncomment config.baseURL = "https://other.com" in a
//       scratch copy and read the compiler error.
//  2 MEDIUM:
//    4. Add a getTimeoutMs() getter and a maskedKey-style
//       safe view of one field.
//    5. Convert a config class to parameter properties
//       (constructor(private readonly ...)) and confirm the
//       behaviour is identical.
//  1 HARD:
//    6. Build the SuiteConfig (Example 6) with validation,
//       getters, and a describe(); then write a retryPolicy()
//       helper that uses ONLY the getters, and prove a config
//       with timeoutMs = -5 throws at creation.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. private readonly fields are assigned:
//     a) anywhere   b) once, in the constructor   c) never -> b
//  2. config.baseURL from outside is:
//     a) readable   b) a compile error (private)
//     c) writable                                           -> b
//  3. showConfig() prints the timeout as:
//     a) 30000   b) 30000ms   c) undefined              -> b
//  4. readonly enforcement happens:
//     a) at runtime   b) at compile time   c) both      -> b
//  5. The commented config.baseURL = line would fail because
//     baseURL is:
//     a) public   b) private AND readonly   c) protected -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Framework config: PlaywrightConfig-style immutable
//    settings prevent mid-run environment switches.
//  * Retry policies: readonly maxMs/retries feed stable retry
//    logic across flaky-test handling.
//  * Secret handling: private readonly apiKey with a masked
//    getter keeps credentials out of logs.
//  * Per-suite configs: each suite builds its own immutable
//    config; sharing is explicit via getters.
//  * Reporting: run metadata (runId readonly) stays attached
//    to results without accidental mutation.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * private readonly x - set once in the constructor, visible
//    only inside the class.
//  * PlaywrightConfig locks baseURL, timeout, retries.
//  * showConfig() is the public read path.
//  * Reassignment (config.baseURL = ...) fails: private AND
//    readonly.
//  * Constructor validation + getters = safe config pattern.
//  * Parameter properties: constructor(private readonly x:
//    string) declares + assigns in one line.
//  * Compile-time only; # for runtime privacy.
//  * File output: URL / Timeout: 30000ms / Retries: 2.
// =============================================================
