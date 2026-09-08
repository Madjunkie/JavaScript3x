// =============================================================
//  TOPIC: REAL-WORLD ENUM - ENVIRONMENTS AS VALUES (207)
//  A clever real-world use of enums: the VALUE does not have
//  to be a simple label - it can be a meaningful piece of data.
//  Here Environment binds each environment NAME to its actual
//  API BASE URL. Environment.QA does not just say "QA" - it
//  carries the URL https://qa.api.com.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

enum Environment {
    Dev = "https://dev.api.com",
    Staging = "https://staging.api.com",
    QA = "https://qa.api.com",
    Prod = "https://api.com"
}
console.log(Environment.QA);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  enum Environment { ... }
//    - Declares an enum for the FOUR deployment environments.
//
//  Dev = "https://dev.api.com"
//  Staging = "https://staging.api.com"
//  QA = "https://qa.api.com"
//  Prod = "https://api.com"
//    - Four members; each VALUE is the base URL of that
//      environment's API.
//    - This is the killer feature: Environment.QA IS the QA
//      base URL. No separate mapping object needed.
//
//  console.log(Environment.QA);
//    - Reads the QA member -> prints its value:
//        -> https://qa.api.com
//
//  Expected output:
//    https://qa.api.com
//
//  WHY STORE URLS IN THE ENUM?
//    - Every environment's URL lives in ONE place.
//    - Code never writes raw URLs - it writes Environment.QA,
//      and the correct URL comes along automatically.
//    - If the QA URL changes, you edit ONE line and every
//      usage updates.
//    - The compiler rejects Environment.QA2 or a typo'd
//      Environment.QAA - only the four members exist.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A CONTACTS LIST on a phone: the name "Home" is linked to
//  the actual phone number. You do not dial numbers from
//  memory - you press "Home" and the number is dialled.
//  Environment is that contacts list: the name QA is linked to
//  its real URL. Code says "talk to QA" and the correct
//  address is used automatically.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: reading every environment URL
console.log(Environment.Dev);       // -> https://dev.api.com
console.log(Environment.Staging);   // -> https://staging.api.com
console.log(Environment.Prod);      // -> https://api.com

// Example 2: building a full API URL by joining the enum URL
// with a path
function apiUrl(env: Environment, path: string): string {
    return env + path;
}
console.log(apiUrl(Environment.QA, "/users"));
// -> https://qa.api.com/users
console.log(apiUrl(Environment.Prod, "/health"));
// -> https://api.com/health
// One function serves every environment - the caller chooses
// with the enum.

// Example 3: the enum used to pick test data per environment
function adminCredentials(env: Environment): string {
    switch (env) {
        case Environment.Dev:
            return "dev_admin / dev_pass";
        case Environment.Staging:
            return "staging_admin / staging_pass";
        case Environment.QA:
            return "qa_admin / qa_pass";
        case Environment.Prod:
            return "prod_admin / prod_pass";
    }
}
console.log(adminCredentials(Environment.QA));
// -> qa_admin / qa_pass

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a SUITE that runs against ANY environment - the
// environment is a parameter typed with the enum
function runSmokeSuite(env: Environment): void {
    console.log("Running smoke suite against " + env);
    console.log("GET " + env + "/health");
}
runSmokeSuite(Environment.Staging);
// -> Running smoke suite against https://staging.api.com
// -> GET https://staging.api.com/health
runSmokeSuite(Environment.Prod);
// -> Running smoke suite against https://api.com
// -> GET https://api.com/health
// The SAME suite, two environments - only the argument
// changes. This is how CI runs one suite per environment.

// Example 5: validating that a raw string from a config file
// is a REAL environment - parse and fall back safely
function parseEnvironment(raw: string): Environment {
    switch (raw) {
        case "dev":
            return Environment.Dev;
        case "staging":
            return Environment.Staging;
        case "qa":
            return Environment.QA;
        case "prod":
            return Environment.Prod;
        default:
            return Environment.Staging;   // safe default
    }
}
const fromConfig = parseEnvironment("qa");
console.log(fromConfig);
// -> https://qa.api.com
console.log(fromConfig === Environment.QA);
// -> true

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: an environment-aware API CLIENT - the enum flows
// from config into every request. This mirrors real
// automation frameworks where one codebase talks to dev,
// staging or prod.
interface ApiClient {
    env: Environment;
    get(path: string): void;
}
class SimpleApiClient implements ApiClient {
    env: Environment;
    constructor(env: Environment) {
        this.env = env;
    }
    get(path: string): void {
        console.log("GET " + this.env + path + " -> 200 OK");
    }
}
function createClientForRun(runEnv: Environment): SimpleApiClient {
    console.log("[CONFIG] environment = " + runEnv);
    return new SimpleApiClient(runEnv);
}
const qaClient = createClientForRun(Environment.QA);
qaClient.get("/users");
// -> [CONFIG] environment = https://qa.api.com
// -> GET https://qa.api.com/users -> 200 OK
const prodClient = createClientForRun(Environment.Prod);
prodClient.get("/health");
// -> [CONFIG] environment = https://api.com
// -> GET https://api.com/health -> 200 OK
// One client class; the environment enum decides the target.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking the member NAME prints.
//     Environment.QA prints "https://qa.api.com", NOT "QA".
//     If you need the name, use Environment.QA (the enum
//     gives the value) - there is no separate name accessor
//     in TS string enums.
//  MISTAKE 2: hardcoding URLs in test code anyway.
//     "https://qa.api.com/users" scattered across tests drifts
//     apart. Use Environment.QA + path everywhere.
//  MISTAKE 3: passing a raw string where the enum is expected.
//     runSmokeSuite("qa") is a compile error - the parameter
//     is typed Environment. Parse raw config strings first.
//  MISTAKE 4: forgetting the URL value ends WITHOUT a slash.
//     Environment.QA + "/users" works because the value is
//     "https://qa.api.com" (no trailing /). Adding one would
//     produce double slashes - keep values consistent.
//  MISTAKE 5: storing secrets in enum values.
//     URLs are fine in an enum; API KEYS and passwords are
//     NOT - enums are plain source code committed to the repo.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Bind each environment to its base URL in ONE enum - a
//    single source of truth for the whole framework.
//  * Type every env parameter as Environment so callers cannot
//    pass an invalid environment.
//  * Build paths by concatenation: env + "/users" - keep the
//    enum values free of trailing slashes.
//  * Write ONE parseEnvironment() for raw config/CLI values,
//    with a safe default.
//  * Keep secrets OUT of enum values - they belong in env
//    variables or secret managers.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept          | TypeScript              | Java          |
//  |------------------|-------------------------|---------------|
//  | Env + URL        | enum Environment { QA = "https://qa.api.com" } | enum Environment { QA("https://qa.api.com"); ... } |
//  | Value access     | Environment.QA          | Environment.QA.getUrl() |
//  | Extra behaviour  | no methods on enum      | methods + fields allowed |
//  | Switch           | switch (env)            | switch (env)   |
//
//  Similarities: both model environments as enums; both switch
//  cleanly; both give compile-time safety.
//  Differences: Java enum constants are objects - QA carries
//  the URL in a private field read via a getter
//  (Environment.QA.getUrl()), with a constructor inside the
//  enum. TypeScript members ARE the value - Environment.QA
//  directly IS "https://qa.api.com", no getter needed. Java
//  can add methods (isProd()); TS uses free functions or
//  switch helpers instead.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is the VALUE of Environment.QA?
//     A: The string "https://qa.api.com" - the QA API base
//        URL.
//  Q2 (Beginner): What does this file print?
//     A: https://qa.api.com
//  Q3 (Intermediate): Why store URLs inside the enum instead
//     of a separate config object?
//     A: One definition, one source of truth. Code writes
//        Environment.QA and gets the URL; changing the URL
//        means editing one line and every usage updates - no
//        drift between a config map and the enum.
//  Q4 (Intermediate): How do you use the enum with a path?
//     A: Concatenate: Environment.QA + "/users" - keep enum
//        values slash-free to avoid double slashes.
//  Q5 (Senior SDET): How do environment enums shape framework
//     design?
//     A: A suite parameterised by Environment runs unchanged
//     against dev, staging and prod - CI simply passes a
//     different member. Base URLs, credentials and gates all
//     switch on the same enum, so a misconfigured environment
//     becomes a compile error, not a 3am failure.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's output, then run it.
//    2. Log all four environment URLs.
//    3. Add a member UAT = "https://uat.api.com" and log it.
//  2 MEDIUM:
//    4. Build apiUrl(env, path) (Example 2) and generate five
//       different endpoint URLs.
//    5. Write envLabel(env): string returning "DEV"/"STAGING"/
//       "QA"/"PROD" by switching on the enum.
//  1 HARD:
//    6. Build the environment-aware client system (Example 6):
//       Environment enum, parseEnvironment() for config
//       strings, ApiClient class, and a suite runner that
//       accepts an Environment - then run the same suite
//       against staging and prod.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. Environment.QA is:
//     a) "QA"   b) "https://qa.api.com"   c) 2        -> b
//  2. The value of Environment.Dev is:
//     a) "https://dev.api.com"   b) "Dev"   c) 0      -> a
//  3. Calling runSmokeSuite("qa") would be:
//     a) fine   b) a compile error - must be Environment
//     c) a runtime error                               -> b
//  4. Storing API SECRETS inside enum values is:
//     a) fine   b) bad - enums live in committed source code
//     c) required                                       -> b
//  5. The file prints:
//     a) QA   b) https://qa.api.com   c) four URLs     -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Multi-environment CI: the same suite runs against dev,
//    staging and prod by parameterising with Environment.
//  * API frameworks: base URLs resolved from one enum instead
//    of hardcoded strings scattered through specs.
//  * Config validation: parseEnvironment() rejects an invalid
//    environment from a YAML/CLI value at startup.
//  * Test data selection: different credentials/fixtures per
//    environment (Example 3).
//  * Onboarding: a new engineer sees every environment URL in
//    one place - no hunting through docs.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Enum values can be real data - here, API base URLs.
//  * Environment.QA -> "https://qa.api.com".
//  * Four members: Dev, Staging, QA, Prod.
//  * One source of truth: edit one line to change every
//    usage.
//  * Concatenate paths: Environment.QA + "/users".
//  * Parameterise suites/clients with the enum; parse raw
//    config strings via a mapping function.
//  * No trailing slashes in values; no secrets in enums.
//  * File output: https://qa.api.com.
// =============================================================
