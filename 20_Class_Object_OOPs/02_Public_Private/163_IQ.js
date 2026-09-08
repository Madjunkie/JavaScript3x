// =============================================================
//  TOPIC: CLASSES - API CLIENT (163_IQ.js)
//  An APIClient class that stores a baseURL and builds full
//  API paths with get(path). Two clients are created for
//  different environments (staging, prod) - the real SDET
//  pattern of environment-based configuration.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class APIClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }
    get(path) {
        return this.baseURL + path;
    }
}
let staging = new APIClient("https://staging.api.com");
let prod = new APIClient("https://prod.api.com");
console.log(staging.get("/users"));
console.log(prod.get("/prod/users"));

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class APIClient { ... }
//    - Blueprint for an API client.
//
//  constructor(baseURL) {
//      this.baseURL = baseURL;
//  }
//    - Stores the environment's base URL on the object.
//
//  get(path) {
//      return this.baseURL + path;
//  }
//    - Joins the base URL and the path into ONE string.
//    - It RETURNS the string - it does not print it.
//
//  let staging = new APIClient("https://staging.api.com");
//  let prod = new APIClient("https://prod.api.com");
//    - Two clients, each with its own baseURL.
//
//  console.log(staging.get("/users"));
//    - "https://staging.api.com" + "/users"
//    - -> https://staging.api.com/users
//
//  console.log(prod.get("/prod/users"));
//    - "https://prod.api.com" + "/prod/users"
//    - -> https://prod.api.com/prod/users
//
//  Expected output:
//    https://staging.api.com/users
//    https://prod.api.com/prod/users
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  The APIClient is like a POSTAL OFFICE with a fixed
//  address (baseURL). get(path) is like writing the full
//  address: office address + street name = complete
//  destination. The staging office and the prod office have
//  different addresses, so the same path leads to different
//  full URLs.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: build a third client and call get
let dev = new APIClient("https://dev.api.com");
console.log(dev.get("/health"));
// -> https://dev.api.com/health

// Example 2: read the baseURL field directly
console.log(staging.baseURL);
// -> https://staging.api.com

// Example 3: use the returned string in a sentence
let url = prod.get("/login");
console.log("Calling: " + url);
// -> Calling: https://prod.api.com/login

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: add a post() method - the API client grows
// into a real request builder
class APIClient2 {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }
    get(path) {
        return "GET " + this.baseURL + path;
    }
    post(path) {
        return "POST " + this.baseURL + path;
    }
}
let client2 = new APIClient2("https://api.vwo.com");
console.log(client2.get("/users"));
// -> GET https://api.vwo.com/users
console.log(client2.post("/users"));
// -> POST https://api.vwo.com/users

// Example 5: path helper that avoids double slashes
class SafeAPIClient {
    constructor(baseURL) {
        this.baseURL = baseURL.replace(/\/$/, "");
    }
    get(path) {
        return this.baseURL + "/" + path.replace(/^\//, "");
    }
}
let safe = new SafeAPIClient("https://api.example.com/");
console.log(safe.get("/orders"));
// -> https://api.example.com/orders
// (baseURL trailing slash + path leading slash handled)

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: async API client that SIMULATES a real fetch
// (the shape Playwright/Node API tests actually use).
// It returns a Promise, so it needs await or .then.
class AsyncAPIClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }
    async get(path) {
        // In real code: return await fetch(this.baseURL + path)
        return "Response from " + this.baseURL + path;
    }
}
async function run() {
    let asyncClient = new AsyncAPIClient("https://api.vwo.com");
    let response = await asyncClient.get("/users");
    console.log(response);
    // -> Response from https://api.vwo.com/users
}
run();

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting `new`.
//     Wrong:  APIClient("https://x.com");   // TypeError
//     Right:  new APIClient("https://x.com");
//  MISTAKE 2: forgetting to call get() with parentheses.
//     Wrong:  staging.get;   // the function itself
//     Right:  staging.get("/users");
//  MISTAKE 3: forgetting `return` in get().
//     Without return, get() gives undefined.
//  MISTAKE 4: double slashes: baseURL "https://x.com/" +
//     "/users" -> "https://x.com//users" (see Example 5).
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Store the base URL ONCE in the constructor - never
//    hard-code it in every test.
//  * One client per environment (staging, prod, dev).
//  * Methods should RETURN values, not print (the caller
//    decides what to do with them).
//  * Normalize slashes to avoid "//" in URLs.
//  * For real HTTP, use async methods (fetch/axios) - see
//    Example 6.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  | Concept        | JavaScript            | Java                       |
//  |----------------|-----------------------|----------------------------|
//  | Class          | class APIClient {}    | public class APIClient     |
//  | Constructor    | constructor(baseURL)  | APIClient(String baseURL)  |
//  | Field          | this.baseURL          | private String baseURL;    |
//  | Method         | get(path) { return }  | String get(String path)    |
//  | New object     | new APIClient("...")  | new APIClient("...")       |
//
//  Similarities: same constructor + method + return shape;
//  APIClient maps directly to a Java REST client class.
//  Differences: Java declares types (String, return type);
//  JS is dynamic. Java HTTP clients (RestAssured) return
//  typed responses; JS returns Promises (async).
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does get(path) return?
//     A: The full URL string: baseURL + path.
//  Q2 (Beginner): Why are there two clients?
//     A: Each environment has its own baseURL - one class,
//        many configurations.
//  Q3 (Intermediate): Why should get() return instead of
//     print?
//     A: Returning lets the caller use the value (log it,
//     assert on it, pass it on) - printing is a dead end.
//  Q4 (Intermediate): What happens if baseURL ends with /?
//     A: You can get "//" in the URL; normalize with
//        replace() (Example 5).
//  Q5 (Senior SDET): How is APIClient used in API
//     automation?
//     A: Test specs create a client per environment, call
//     get/post, and assert on status/body - the base class
//     of every API test suite (like RestAssured in Java).
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a client for "https://test.api.com" and print
//       get("/ping").
//    2. Print prod.baseURL directly.
//    3. Add a userPath() method returning "/users/" + id.
//  2 MEDIUM:
//    4. Add a put(path) method that returns "PUT " + url.
//    5. Build a client that stores an apiKey and includes it
//       in the returned string.
//  1 HARD:
//    6. Create a client with get/post/put/delete methods that
//       each return "METHOD url" strings, then build a mini
//       test that calls all four and prints them.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. staging.get("/users") returns: a) https://staging.api.com/users
//     b) https://prod.api.com/users  c) undefined         -> a
//  2. prod.get("/prod/users") returns: a) https://prod.api.com/prod/users
//     b) https://prod.api.com/users  c) error             -> a
//  3. get() uses return because: a) it must print
//     b) the caller needs the value  c) it is required     -> b
//  4. Two clients exist so: a) each env has its own baseURL
//     b) classes need 2 objects  c) it is a bug            -> a
//  5. Forgetting new would: a) work  b) TypeError
//     c) create a copy                                    -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * API testing: the client builds request URLs per
//    environment - the same class powers staging and prod
//    suites.
//  * Playwright: page.request.get(baseURL + path) - same
//    URL-building idea built into the framework.
//  * RestAssured (Java): given().baseUri(baseURL) - the
//    exact Java equivalent.
//  * Environment config: baseURLs live in config files and
//    are passed to the constructor.
//  * Async: real clients return Promises - await them.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * APIClient stores baseURL in the constructor.
//  * get(path) returns baseURL + path (returns, not prints).
//  * One client per environment = reusable config.
//  * Normalize slashes to avoid // URLs.
//  * Real clients are async (fetch/axios/RestAssured).
//  * Output: staging /users and prod /prod/users URLs.
//  * Real use: API test suites, env config, Playwright
//    request, RestAssured.
// =============================================================
