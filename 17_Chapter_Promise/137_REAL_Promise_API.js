// =============================================================
//  TOPIC: PROMISE .then() - reading a resolved value
//  .then() is the "pick up window" of a promise: it runs ONLY
//  when the promise succeeds (fulfilled) and gives you the
//  resolved value.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

let apiCall = new Promise(function(resolve, reject){
        resolve({status : 200, body : "User Data"});
});

apiCall.then(function(response){
    console.log(response);
    console.log(response.status);
    console.log(response.body);
});

// .then() runs ONLY when the promise resolves successfully.

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  new Promise(function(resolve, reject){ resolve({...}); });
//  - The executor immediately calls resolve with an OBJECT:
//    { status: 200, body: "User Data" }. The promise becomes
//    fulfilled and carries that object as its value.
//
//  apiCall.then(function(response){ ... });
//  - .then() registers a handler. When the promise fulfills,
//    JavaScript calls the handler and passes the resolved value
//    as the argument - here the object becomes `response`.
//
//  console.log(response);
//    -> { status: 200, body: 'User Data' }
//  console.log(response.status);
//    -> 200
//  console.log(response.body);
//    -> User Data
//
//  Why: the promise resolved with an object, so we can use the
//  dot operator on it exactly like any normal object.
//
//  Memory picture:
//    Promise object
//       [[PromiseResult]] = { status: 200, body: "User Data" }
//              |
//              |  (when fulfilled)
//              v
//    .then(function(response) { ... })   response === the object
//
//  Note: the original code has NO .catch(). If this promise
//  rejected, the error would be unhandled. See section 6.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: .then() receiving a simple string
let greeting = Promise.resolve("Hello, World!");
greeting.then(function (msg) {
    console.log("Ex1:", msg);
});
// -> Ex1: Hello, World!

// Example 2: .then() receiving a number
let score = Promise.resolve(95);
score.then(function (marks) {
    console.log("Ex2: Score =", marks);
});
// -> Ex2: Score = 95

// Example 3: .then() receiving an object - API style
let user = Promise.resolve({ id: 1, name: "Madhu", role: "SDET" });
user.then(function (u) {
    console.log("Ex3:", u.name, "is a", u.role);
});
// -> Ex3: Madhu is a SDET

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: returning a value from .then() creates a NEW
// promise that resolves with the returned value (chaining)
Promise.resolve(10)
    .then(function (num) {
        console.log("Ex4 step 1:", num);
        return num * 2;
    })
    .then(function (doubled) {
        console.log("Ex4 step 2:", doubled);
    });
// -> Ex4 step 1: 10
// -> Ex4 step 2: 20
// (step 2 prints AFTER Ex5/Adv lines - microtask scheduling
//  interleaves handlers; the LOGIC is still 10 then 20)

// Example 5: a function returning a promise, called then
// consumed - the pattern behind every API wrapper
function fetchUser(id) {
    return new Promise(function (resolve) {
        resolve({ id: id, status: 200, body: "User " + id });
    });
}
fetchUser(7).then(function (response) {
    console.log("Ex5: status", response.status, "-", response.body);
});
// -> Ex5: status 200 - User 7

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  A small "API simulator" whose .then() receives a result
//  object, showing how real request libraries deliver data.
// =============================================================

function callApi(endpoint) {
    return new Promise(function (resolve, reject) {
        let ok = endpoint === "/users";
        if (ok) {
            resolve({ status: 200, body: ["Alice", "Bob"] });
        } else {
            reject({ status: 404, body: "Not Found" });
        }
    });
}

callApi("/users").then(function (res) {
    console.log("Adv success:", res.status, res.body);
});
// -> Adv success: 200 [ 'Alice', 'Bob' ]

callApi("/orders").then(function (res) {
    console.log("Adv success:", res.status);
}).catch(function (err) {
    console.log("Adv error:", err.status, err.body);
});
// -> Adv error: 404 Not Found

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting the argument - .then(function() {})
//     gives you no access to the resolved value.
//  MISTAKE 2: calling .then(response) instead of passing a
//     function. .then() expects a FUNCTION, not a variable.
//     Wrong:  promise.then(console.log(response))
//     Right:  promise.then(function(response){ console.log(response); })
//  MISTAKE 3: no .catch() - if the promise rejects, nobody
//     handles it (modern Node crashes on unhandled rejections).
//     Right:  apiCall.then(...).catch(...);
//  MISTAKE 4: thinking .then() runs immediately. It runs in a
//     later microtask, after the current synchronous code.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Always return the promise from a function and attach
//    .catch() at the end of the chain.
//  * Use .then() for ONE logical step; keep handlers small.
//  * Resolve with objects ({ status, body }) - easier to read
//    and extend than single values.
//  * In modern code prefer async/await (chapter 18) - it is
//    .then() written more readably, but you must understand
//    .then() first.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  .then(callback) is similar to Java's thenAccept() on a
//  CompletableFuture.
//
//  | Concept            | JavaScript                     | Java                          |
//  |--------------------|--------------------------------|-------------------------------|
//  | Value later        | Promise.resolve(obj)           | CompletableFuture.completedFuture(obj) |
//  | Handle success     | promise.then(fn)               | future.thenAccept(fn)         |
//  | Handler argument   | function (response) {...}      | response -> {...}             |
//  | Chain transform    | .then(x => x * 2)              | .thenApply(x -> x * 2)        |
//  | Handle failure     | .catch(fn)                     | .exceptionally(fn)            |
//
//  Similarities: both register a callback that receives the
//  future value; both support chaining.
//  Differences: JS then() handlers are one function that gets
//  the value; Java thenAccept consumes, thenApply transforms
//  (returns a new CompletableFuture). Java lambdas are typed;
//  JS is dynamic.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does .then() do?
//     A: It registers a function that runs when the promise
//        fulfills, receiving the resolved value.
//  Q2 (Beginner): What argument does the .then() handler get?
//     A: The value passed to resolve() - string, number,
//        object, anything.
//  Q3 (Intermediate): What happens if you return a value from
//     inside .then()?
//     A: A new promise is created that resolves with that
//        value, enabling chaining.
//  Q4 (Intermediate): Why is .catch() important?
//     A: Without it a rejected promise is unhandled, which
//        crashes modern Node and hides test failures.
//  Q5 (Senior SDET): In Playwright, why do you need await on
//     locator actions?
//     A: Actions return promises; await is the .then() of
//        async/await - it pauses the test until the action
//        settles, so failures surface at the right step.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a promise resolving with "Pass" and print it
//       with .then().
//    2. Resolve with { status: 201, body: "Created" } and print
//       status and body separately.
//    3. Chain two .then() calls that each add 5 to a number.
//  2 MEDIUM:
//    4. Write getConfig() returning a promise resolving with
//       { timeout: 5000, retries: 3 } and print both fields.
//    5. Build a chain: resolve with "user" -> append "-token" ->
//       print the final string.
//  1 HARD:
//    6. Write login(username, password) returning a promise that
//       resolves with { token, expiresIn } for "admin"/"admin123"
//       and rejects otherwise. Handle both paths.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. .then() runs when the promise is: a) pending b) fulfilled
//     c) rejected                                             -> b
//  2. The .then() handler receives: a) the resolve() value
//     b) the promise object  c) nothing                      -> a
//  3. Returning a value from .then() creates: a) an error
//     b) a new promise  c) a loop                            -> b
//  4. response.status in the original code prints: a) 200
//     b) "User Data"  c) undefined                           -> a
//  5. A chain without .catch() risks: a) slower code
//     b) unhandled rejection crash  c) nothing               -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * API tests: const res = await request.get(url); - the
//    promise resolves with the response object; .then() is the
//    manual version of that await.
//  * Playwright: page.waitForResponse(url).then(res => ...)
//    verifies network calls during a test.
//  * Cypress: cy.request(...).then(res => { expect(res.status).to.eq(200); })
//  * Test data setup: beforeAll(() => api.createUser().then(user => {...}))
//  * Every HTTP client (axios, supertest, fetch) resolves with
//    { status, body } shaped objects - exactly like the
//    teacher's example.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * .then(handler) runs ONLY on fulfillment.
//  * Handler receives the resolve() value.
//  * Values can be strings, numbers, objects, arrays.
//  * return inside .then() chains a new promise.
//  * Object results: response.status / response.body.
//  * Always add .catch() after .then().
//  * Handlers run as microtasks - after sync code.
//  * Real use: API responses, waits, test setup.
// =============================================================
