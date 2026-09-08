// =============================================================
//  TOPIC: PROMISE .catch() - handling failures
//  .catch() is the "problem counter" of a promise: it runs
//  ONLY when the promise is rejected, and receives the reason.
//  It is the safety net that turns a crash into a readable
//  message.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

let apiCall = new Promise(async function (resolve, reject) {
    // I will make call...
    reject("500 Error");
});

apiCall.then(function (data) {
    console.log("Data is success!!")
}).catch(function (error) {
    console.log(error)
});


// .catch() runs ONLY when the promise is rejected.
//  .then() is completely skipped.

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  new Promise(async function (resolve, reject) { ... })
//  - A promise whose executor is declared `async`. This is
//    unusual (the teacher wrote it to show a "real API" feel).
//    Note: an async executor works, but it is NOT a best
//    practice - the promise constructor does not await it, and
//    errors thrown inside would be swallowed. Prefer a normal
//    function (or no executor wrapper at all).
//
//  // I will make call...
//  - A comment standing in for a real network call.
//
//  reject("500 Error");
//  - The executor rejects the promise with the string
//    "500 Error". The promise settles as REJECTED.
//
//  apiCall.then(function (data) { console.log("Data is success!!"); })
//  - .then() is registered, but since the promise REJECTED,
//    this handler is SKIPPED entirely. `data` is never used.
//
//  .catch(function (error) { console.log(error); })
//  - .catch() is the rejection handler. It receives the reason
//    "500 Error" and prints it.
//
//  Expected output:
//    500 Error
//
//  Why: rejection skips .then() and jumps straight to .catch().
//  This is the whole point - success and failure have separate
//  handlers, so test code can fail loudly and clearly.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: catch a rejected promise
let task = Promise.reject("Task failed");
task.catch(function (reason) {
    console.log("Ex1:", reason);
});
// -> Ex1: Task failed

// Example 2: then + catch - success path
let login = Promise.resolve("Login OK");
login.then(function (msg) {
    console.log("Ex2:", msg);
}).catch(function (err) {
    console.log("Ex2 error:", err);
});
// -> Ex2: Login OK   (.catch is skipped)

// Example 3: then + catch - failure path
let logout = Promise.reject("Session expired");
logout.then(function (msg) {
    console.log("Ex3:", msg);   // never runs
}).catch(function (err) {
    console.log("Ex3 error:", err);
});
// -> Ex3 error: Session expired

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: catch with an Error object - the professional way
function riskyCall() {
    return new Promise(function (resolve, reject) {
        reject(new Error("Connection timeout"));
    });
}
riskyCall().then(function (data) {
    console.log("Ex4:", data);
}).catch(function (err) {
    console.log("Ex4 caught:", err.message);
});
// -> Ex4 caught: Connection timeout

// Example 5: a chain where a middle step fails - everything
// after it is skipped, .catch handles it once
Promise.resolve("start")
    .then(function (step) {
        console.log("Ex5:", step);
        throw new Error("Broke in step 2");
    })
    .then(function () {
        console.log("Ex5: this never runs");
    })
    .catch(function (err) {
        console.log("Ex5 caught:", err.message);
    });
// -> Ex5: start
// -> Ex5 caught: Broke in step 2

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  Retry pattern: catch decides whether to retry a flaky API
//  call - a real Senior SDET tool.
// =============================================================

function flakyApi(attempt) {
    return new Promise(function (resolve, reject) {
        if (attempt < 3) {
            reject("Server error (attempt " + attempt + ")");
        } else {
            resolve("Success on attempt " + attempt);
        }
    });
}

function callWithRetry(maxAttempts) {
    let attempt = 1;
    function tryAgain() {
        return flakyApi(attempt).catch(function (err) {
            console.log("Adv retry:", err);
            attempt++;
            if (attempt <= maxAttempts) {
                return tryAgain();
            }
            throw new Error("All attempts failed");
        });
    }
    return tryAgain();
}

callWithRetry(3).then(function (msg) {
    console.log("Adv final:", msg);
}).catch(function (err) {
    console.log("Adv final error:", err.message);
});
// -> Adv retry: Server error (attempt 1)
// -> Adv retry: Server error (attempt 2)
// -> Adv final: Success on attempt 3
// (retry logic lives INSIDE .catch - that is the pattern behind
//  Playwright's test retries and API retry libraries)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting .catch() - a rejected promise with no
//     handler crashes modern Node (ERR_UNHANDLED_REJECTION).
//     Wrong:  Promise.reject("boom");   // crash
//     Right:  Promise.reject("boom").catch(err => console.log(err));
//  MISTAKE 2: putting .catch() BEFORE .then() - order matters.
//     Wrong:  promise.catch(...).then(...);   // catch handles
//                                             // the original,
//                                             // then runs next
//     Right:  promise.then(...).catch(...);
//  MISTAKE 3: thinking .catch() runs on success - it does not;
//     it is skipped when the promise fulfills.
//  MISTAKE 4: catching and not returning/rethrowing - a
//     .catch() that returns nothing turns a failure into a
//     fulfilled promise with undefined.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Always end chains with .catch() (or use async/await +
//    try/catch).
//  * Reject with new Error("message") so stack traces exist.
//  * Put .catch() AFTER .then() in the chain.
//  * Use .catch() to implement retries, fallbacks, and
//    clear test failure messages.
//  * In automation, never swallow errors silently - log them.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  .catch() is similar to Java's try/catch or a
//  CompletableFuture.exceptionally().
//
//  | Concept            | JavaScript                     | Java                          |
//  |--------------------|--------------------------------|-------------------------------|
//  | Throw failure      | reject(new Error("500"))      | throw new RuntimeException("500") |
//  | Handle failure     | promise.catch(fn)             | try { ... } catch (Exception e) |
//  | Async failure      | .catch(err => ...)            | future.exceptionally(ex -> ...) |
//  | Always run after   | .finally(fn)                  | finally { ... }                |
//
//  Similarities: both capture the failure reason and let you
//  react to it.
//  Differences: Java exceptions are synchronous and checked;
//  JS rejections are asynchronous values. A JS .catch() can
//  recover and continue the chain; Java rethrows or handles
//  inline.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): When does .catch() run?
//     A: Only when the promise is rejected.
//  Q2 (Beginner): What does .catch() receive?
//     A: The rejection reason passed to reject() - usually a
//        string or an Error object.
//  Q3 (Intermediate): What happens to .then() when a promise
//     rejects?
//     A: It is skipped; control jumps to the next .catch().
//  Q4 (Intermediate): Why reject with new Error(...)?
//     A: You get a stack trace, which makes debugging and test
//        failure reports much better.
//  Q5 (Senior SDET): How do you implement retries with .catch()?
//     A: Inside .catch(), check the attempt count and return
//        the call again (or rethrow after max attempts) - the
//        chain continues as long as .catch() returns a promise.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Reject with "No internet" and catch it, printing the
//       reason.
//    2. Create a promise that resolves; add .then() and .catch()
//       and verify .catch() does not print.
//    3. Reject with new Error("404") and print err.message.
//  2 MEDIUM:
//    4. Chain three .then()s, throw in the second, and show
//       that the third is skipped while .catch() runs.
//    5. Write a function that returns a promise rejecting when
//       a password is shorter than 6 characters; catch and
//       print a friendly message.
//  1 HARD:
//    6. Build download(file) that rejects randomly (Math.random
//       < 0.5); wrap it in downloadWithRetry(max) that retries
//       up to 3 times before failing.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. .catch() runs when the promise is: a) fulfilled
//     b) rejected  c) pending                               -> b
//  2. On rejection, .then() is: a) skipped  b) run with the
//     error  c) run twice                                    -> a
//  3. Promise.reject("x").catch(e => console.log(e)) prints:
//     a) "x"  b) undefined  c) nothing                       -> a
//  4. Rejecting with new Error("500") lets you access:
//     a) err.message  b) err.status  c) err.body             -> a
//  5. A .catch() without a return: a) recovers silently
//     b) crashes  c) keeps the rejection                     -> a
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * API tests: request.get(...).catch(err => fail test with
//    the exact status code).
//  * Playwright: page.waitForSelector().catch(...) - handle
//    "element never appeared" as a timeout, not a crash.
//  * Cypress: cy.intercept(...) failures surface through
//    catch-style handling in custom commands.
//  * Test data cleanup: cleanup().catch(err => log) so one
//    failing teardown does not hide other results.
//  * Retry utilities: axios-retry, Playwright retries - all
//    built on the catch-and-retry pattern from section 4.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * .catch(handler) runs ONLY on rejection.
//  * Handler receives the reject() reason.
//  * .then() is skipped when the promise rejects.
//  * Chain order: promise.then(...).catch(...).
//  * Reject with new Error("msg") for stack traces.
//  * Never leave a rejection unhandled - Node crashes.
//  * .catch() can retry: return the call again.
//  * Java equivalent: try/catch, future.exceptionally().
//  * Real use: API errors, waits, retries, cleanup.
// =============================================================
