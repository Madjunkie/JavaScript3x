// =============================================================
//  TOPIC: PROMISE .finally() - runs no matter what
//  .finally() is the "cleanup crew" of a promise chain. It runs
//  whether the promise succeeded or failed - like taking off
//  your gloves after a job, win or lose.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

let apiCall = new Promise(function(resolve,reject){
    resolve({ status: 200});
    //reject("error");

})

apiCall.then(function(data){
    console.log(data);
}).catch(function(error){
    console.log(error);
}).finally(function(){
    // Always Executed!
     console.log("I will be executed anyhow!!");
})

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  new Promise(function(resolve, reject){
//      resolve({ status: 200 });
//      //reject("error");
//  })
//  - The promise resolves with the object { status: 200 }.
//    The reject line is commented out - the teacher left it
//    there so you can switch paths by uncommenting.
//
//  apiCall.then(function(data){ console.log(data); })
//  - Success path: prints the resolved object.
//    -> { status: 200 }
//
//  .catch(function(error){ console.log(error); })
//  - Failure path: skipped here because the promise resolved.
//
//  .finally(function(){ console.log("I will be executed anyhow!!"); })
//  - ALWAYS runs, after then or catch finishes.
//    -> I will be executed anyhow!!
//
//  Expected output:
//    { status: 200 }
//    I will be executed anyhow!!
//
//  If you uncomment reject("error"), the output becomes:
//    error
//    I will be executed anyhow!!
//  - .finally() does not care which path was taken.
//
//  Key fact: .finally() receives NO argument and its return
//  value is ignored - it is for side effects (cleanup, logging,
//  closing browsers), not for data.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: finally on the success path
Promise.resolve("Payment done")
    .then(function (msg) {
        console.log("Ex1:", msg);
    })
    .finally(function () {
        console.log("Ex1 cleanup: receipt printed");
    });
// -> Ex1: Payment done
// -> Ex1 cleanup: receipt printed

// Example 2: finally on the failure path
Promise.reject("Payment failed")
    .catch(function (err) {
        console.log("Ex2 error:", err);
    })
    .finally(function () {
        console.log("Ex2 cleanup: receipt printed");
    });
// -> Ex2 error: Payment failed
// -> Ex2 cleanup: receipt printed

// Example 3: finally WITHOUT catch - runs, but the rejection
// still propagates (an unhandled rejection would crash Node)
Promise.resolve("Download complete")
    .finally(function () {
        console.log("Ex3: closing connection");
    })
    .then(function (msg) {
        console.log("Ex3:", msg);
    });
// -> Ex3: closing connection
// -> Ex3: Download complete
// (finally runs first, then the next .then gets the value)

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: finally does NOT receive the value or the error
Promise.resolve("secret value")
    .finally(function (arg) {
        console.log("Ex4 finally arg is:", arg);
    })
    .then(function (msg) {
        console.log("Ex4 value still flows:", msg);
    });
// -> Ex4 finally arg is: undefined
// -> Ex4 value still flows: secret value
// (finally's callback gets nothing; the value passes THROUGH)

// Example 5: cleanup around a simulated test run
function runTest(name) {
    return new Promise(function (resolve, reject) {
        if (name === "flaky") {
            reject("Test failed: " + name);
        } else {
            resolve("Test passed: " + name);
        }
    });
}
runTest("login")
    .then(function (msg) {
        console.log("Ex5:", msg);
    })
    .catch(function (err) {
        console.log("Ex5:", err);
    })
    .finally(function () {
        console.log("Ex5: closing browser");
    });
// -> Ex5: Test passed: login
// -> Ex5: closing browser

runTest("flaky")
    .then(function (msg) {
        console.log("Ex5b:", msg);
    })
    .catch(function (err) {
        console.log("Ex5b:", err);
    })
    .finally(function () {
        console.log("Ex5b: closing browser");
    });
// -> Ex5b: Test failed: flaky
// -> Ex5b: closing browser

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  finally returns a promise that passes the ORIGINAL result
//  through - you can log timing without touching the data.
// =============================================================

function apiRequest(name) {
    return new Promise(function (resolve, reject) {
        let ok = name !== "orders";
        if (ok) {
            resolve({ status: 200, body: name + " data" });
        } else {
            reject({ status: 500, body: "Server exploded" });
        }
    });
}

function measured(name) {
    let start = Date.now();
    return apiRequest(name)
        .then(function (res) {
            console.log("Adv success:", res.status, res.body);
        })
        .catch(function (err) {
            console.log("Adv error:", err.status, err.body);
        })
        .finally(function () {
            console.log("Adv took", (Date.now() - start) + "ms");
        });
}

measured("users");
// -> Adv success: 200 users data
// -> Adv took ~0ms  (timing measured even on success)

measured("orders");
// -> Adv error: 500 Server exploded
// -> Adv took ~0ms  (timing measured even on failure)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: expecting .finally() to receive the value.
//     Wrong:  promise.finally(v => console.log(v)) // undefined
//     Right:  promise.then(v => console.log(v)).finally(cleanup)
//  MISTAKE 2: using .finally() to handle the rejection - it
//     cannot; without .catch() the rejection still propagates
//     and can crash the process.
//  MISTAKE 3: returning data from .finally() - it is ignored.
//     The original value/error flows through untouched.
//  MISTAKE 4: forgetting .finally() runs AFTER .then/.catch
//     handlers, so cleanup that must happen before other code
//     needs careful ordering.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Use .finally() for cleanup: close browser, delete test
//    data, stop timers, restore state.
//  * Keep .finally() handlers side-effect only - no data work.
//  * Always pair .finally() with .catch() when the promise can
//    reject, so failures are handled AND cleanup still runs.
//  * In test hooks, a returned promise with .finally() in
//    afterEach guarantees teardown even on failure.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  .finally() is the promise version of Java's finally block
//  in try/catch/finally.
//
//  | Concept            | JavaScript                     | Java                          |
//  |--------------------|--------------------------------|-------------------------------|
//  | Always run         | promise.finally(fn)            | finally { ... }               |
//  | No access to data  | finally(arg) -> undefined      | finally has no result access  |
//  | Success path       | .then(fn)                      | try { ... }                   |
//  | Failure path       | .catch(fn)                     | catch (Exception e) { ... }   |
//
//  Similarities: both run no matter what; both are for cleanup;
//  neither receives the success value.
//  Differences: Java finally is synchronous and blocks; JS
//  .finally() returns a NEW promise and runs asynchronously.
//  In Java, finally can override the return value; in JS it
//  cannot - the original result always passes through.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): When does .finally() run?
//     A: After the promise settles, whether fulfilled or
//        rejected.
//  Q2 (Beginner): Does .finally() receive the resolved value?
//     A: No. It receives nothing; the value flows through to
//        the next handler.
//  Q3 (Intermediate): Can .finally() change the result?
//     A: No. It returns a promise that resolves with the
//        original value (or rejects with the original reason).
//  Q4 (Intermediate): Why not just put cleanup in .then()?
//     A: .then() only runs on success; .finally() covers both
//        paths.
//  Q5 (Senior SDET): Where do you use .finally() in a test
//     framework?
//     A: In afterEach/teardown - close browsers, delete created
//        users, reset state - so resources are released even
//        when the test fails.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Resolve a promise and add .finally() that logs
//       "Finished".
//    2. Reject a promise, catch it, and add .finally() that
//       logs "Cleanup done".
//    3. Chain .then().catch().finally() and log the order of
//       execution.
//  2 MEDIUM:
//    4. Write loadPage() that resolves with a page object or
//       rejects; use .finally() to log "browser released".
//    5. Measure how long a promise chain takes using Date.now()
//       in .finally().
//  1 HARD:
//    6. Write a retry helper that calls an API up to 3 times,
//       logs each attempt, and in .finally() logs the total
//       time and attempt count.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. .finally() runs when the promise: a) fulfills only
//     b) rejects only  c) settles either way                -> c
//  2. The argument received by a .finally() handler is:
//     a) the value  b) the error  c) undefined              -> c
//  3. After .finally(), the value: a) is lost  b) passes
//     through  c) becomes undefined                         -> b
//  4. .finally() is best used for: a) transforming data
//     b) cleanup  c) handling rejections                    -> b
//  5. A chain with .finally() but no .catch() and a rejection:
//     a) crashes (unhandled)  b) is fine  c) ignores it     -> a
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: afterEach(async () => { await browser.close().finally(...) })
//  * Cypress: cy.then(...).finally(...) style cleanup in
//    custom commands.
//  * API tests: delete test data in .finally() so a failing
//    assertion does not leave garbage behind.
//  * Test hooks: beforeAll creates data, afterAll uses
//    .finally() to guarantee cleanup.
//  * Reporters: .finally() logs timing/status for every test
//    regardless of pass/fail.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * .finally(fn) runs after settle - success OR failure.
//  * Receives NO argument; return value is ignored.
//  * Original value/error passes through to the next handler.
//  * Use for cleanup: browsers, data, timers, logs.
//  * Pair with .catch() - finally alone does not handle errors.
//  * Java equivalent: finally { } block.
//  * Real use: teardown, resource release, timing logs.
// =============================================================
