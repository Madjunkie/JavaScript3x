// =============================================================
//  TOPIC: Promise.all - run many promises in PARALLEL, wait
//  for ALL of them
//  Promise.all is like sending 3 friends to buy 3 different
//  things at the same time: you wait until ALL come back. If
//  ONE fails, the whole trip is a failure ("fail fast").
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

let checkAuth = Promise.resolve("Auth Ok");
let checkDB = Promise.resolve("DB OK");
let checkCache = Promise.resolve("Cache OK");

Promise.all([checkAuth, checkDB, checkCache]).then(function (results) {
    console.log("All checks:", results);
})

Promise.all([
    Promise.resolve("OK"),
    Promise.reject("DB DOWN"),
    Promise.resolve("OK")
])
    .then(function (r) { console.log(r); })
    .catch(function (err) { console.log("Failed:", err); });

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  Part 1 - everything succeeds:
//  Promise.resolve("Auth Ok") etc.
//  - Three already-fulfilled promises. Promise.resolve(x)
//    creates a promise fulfilled with x.
//
//  Promise.all([checkAuth, checkDB, checkCache])
//  - Takes an ARRAY of promises and returns ONE new promise.
//    All three run "in parallel" (concurrently on the event
//    loop). When ALL fulfill, the combined promise fulfills
//    with an array of results IN THE SAME ORDER as the input.
//
//  .then(function (results) { console.log("All checks:", results); })
//    -> All checks: [ 'Auth Ok', 'DB OK', 'Cache OK' ]
//
//  Part 2 - one promise fails:
//  Promise.all([OK, DB DOWN, OK])
//  - The second promise is already REJECTED.
//
//  Behavior: Promise.all FAILS FAST. As soon as ONE input
//  rejects, the combined promise rejects with THAT reason -
//  it does NOT wait for the others.
//
//  .then(...) is skipped.
//  .catch(function (err) { console.log("Failed:", err); })
//    -> Failed: DB DOWN
//
//  Expected output:
//    All checks: [ 'Auth Ok', 'DB OK', 'Cache OK' ]
//    Failed: DB DOWN
//
//  Why two lines: the first group all succeeds; the second
//  group has a rejection, so its .then() is skipped and its
//  .catch() prints the first failure reason.
//
//  Important subtlety: even though the combined promise
//  rejects "early", the OTHER promises still run to
//  completion - Promise.all just stops REPORTING them.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: all succeed - results keep input order
let t1 = Promise.resolve("PASS");
let t2 = Promise.resolve("PASS");
let t3 = Promise.resolve("PASS");
Promise.all([t1, t2, t3]).then(function (results) {
    console.log("Ex1:", results);
});
// -> Ex1: [ 'PASS', 'PASS', 'PASS' ]

// Example 2: one fails - catch receives the failure
let u1 = Promise.resolve("PASS");
let u2 = Promise.reject("FAIL");
let u3 = Promise.resolve("PASS");
Promise.all([u1, u2, u3])
    .then(function (r) {
        console.log("Ex2 all:", r);
    })
    .catch(function (err) {
        console.log("Ex2 failed:", err);
    });
// -> Ex2 failed: FAIL
// (the .then does not run at all)

// Example 3: empty array - resolves immediately with []
Promise.all([]).then(function (results) {
    console.log("Ex3: empty =", results);
});
// -> Ex3: empty = []

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: parallel API-like calls (simulated with timers)
function apiCall(name, ms, shouldFail) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (shouldFail) {
                reject(name + " 500");
            } else {
                resolve(name + " 200");
            }
        }, ms);
    });
}

Promise.all([
    apiCall("GET /users", 300),
    apiCall("GET /orders", 100),
    apiCall("GET /products", 200)
]).then(function (results) {
    console.log("Ex4 all done:", results);
});
// -> Ex4 all done: [ 'GET /users 200', 'GET /orders 200', 'GET /products 200' ]
// (all three run at the same time; order in results is input order)

// Example 5: health checks - the classic framework startup
let healthChecks = [
    Promise.resolve("auth: UP"),
    Promise.resolve("db: UP"),
    Promise.resolve("cache: UP")
];
Promise.all(healthChecks).then(function (status) {
    console.log("Ex5:", status.join(", "));
});
// -> Ex5: auth: UP, db: UP, cache: UP

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  Parallel test-data setup with fail-fast: create users in
//  parallel; if ANY fails, skip the test run.
// =============================================================

function createTestUser(name, ok) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (ok) {
                resolve({ name: name, id: Math.floor(Math.random() * 1000) });
            } else {
                reject("Failed to create " + name);
            }
        }, 150);
    });
}

Promise.all([
    createTestUser("alice", true),
    createTestUser("bob", true),
    createTestUser("carol", false)   // <- one fails
])
    .then(function (users) {
        console.log("Adv all users:", users.map(function (u) { return u.name; }));
    })
    .catch(function (err) {
        console.log("Adv failed fast:", err);
    });
// -> Adv failed fast: Failed to create carol
// (alice/bob still finish in the background, but Promise.all
//  reports the failure immediately - fail fast)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: passing promises as separate arguments.
//     Wrong:  Promise.all(p1, p2, p3)
//     Right:  Promise.all([p1, p2, p3])   // ARRAY
//  MISTAKE 2: thinking Promise.all runs tasks sequentially.
//     It starts them all at once (concurrently).
//  MISTAKE 3: forgetting that ONE rejection fails the whole
//     batch - use allSettled (file 142) when you want
//     individual results.
//  MISTAKE 4: expecting results in completion order - results
//     always match the input array order.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Use Promise.all when every task MUST succeed (health
//    checks, parallel setup).
//  * Use it for independent tasks only - no step depends on
//    another step's result.
//  * Always attach .catch() - one failure otherwise crashes.
//  * Results array is positionally aligned with inputs.
//  * For "collect all results even if some fail", use
//    Promise.allSettled (file 142).
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  Promise.all is similar to Java's CompletableFuture.allOf()
//  or a parallel stream with a join.
//
//  | Concept            | JavaScript                     | Java                          |
//  |--------------------|--------------------------------|-------------------------------|
//  | Wait for all       | Promise.all([...])            | CompletableFuture.allOf(...)  |
//  | Collect results    | .then(results => ...)         | thenApply / join()            |
//  | Fail fast          | one reject rejects all        | exceptionally / get() throws  |
//  | Parallel tasks     | event loop concurrency        | thread pool / parallelStream |
//
//  Similarities: both wait for a group of async tasks and both
//  fail/throw when one task fails.
//  Differences: JS results arrive as an array in order; Java
//  allOf() returns Void and you must join() each future to
//  collect values. Java actually uses threads; JS uses one
//  thread with interleaved I/O.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does Promise.all do?
//     A: Takes an array of promises and resolves with an array
//        of all their values once every one fulfills.
//  Q2 (Beginner): What happens if one promise rejects?
//     A: Promise.all rejects immediately with that reason;
//        .then() is skipped.
//  Q3 (Intermediate): Do the promises run sequentially?
//     A: No - they start concurrently; the results array is in
//        input order, not completion order.
//  Q4 (Intermediate): How is Promise.all different from
//     Promise.allSettled?
//     A: all() fails fast on the first rejection; allSettled()
//        waits for every promise and reports each status.
//  Q5 (Senior SDET): When would you use Promise.all in test
//     automation?
//     A: Parallel setup (create N users), health checks before
//       a suite, or running independent API tests concurrently -
//       with fail-fast so a broken dependency stops the run.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Promise.all over three resolved strings; log the array.
//    2. Promise.all with one rejected promise; catch the error.
//    3. Verify result order equals input order with different
//       completion times.
//  2 MEDIUM:
//    4. Create three timed apiCall promises (100/300/200 ms);
//       log total time and results.
//    5. Use Promise.all to run two functions that each return a
//       promise and combine their results into one message.
//  1 HARD:
//    6. Write runParallelWithFailFast(tasks) that starts all
//       tasks, waits for all, and reports the first error -
//       then compare with allSettled behavior.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. Promise.all expects: a) an array of promises  b) separate
//     arguments  c) a single promise                        -> a
//  2. If one input rejects, Promise.all: a) waits for the rest
//     b) rejects immediately  c) resolves with the others    -> b
//  3. Results are ordered: a) by completion time  b) by input
//     order  c) randomly                                     -> b
//  4. Promise.all([]) resolves with: a) []  b) undefined
//     c) an error                                            -> a
//  5. To collect all outcomes despite failures, use:
//     a) Promise.all  b) Promise.allSettled  c) Promise.race  -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: Promise.all([page.waitForResponse(...), page.click(...)])
//    to act and wait for the network in parallel.
//  * API tests: fire several independent requests at once and
//    assert all statuses.
//  * Test data: create users/orders in parallel before a
//    suite; fail fast if setup breaks.
//  * Health checks: auth, db, cache checks before the run -
//    exactly the teacher's first example.
//  * Cypress: cy.promiseAll-style helpers or cy.then with
//    Promise.all for parallel custom commands.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * Promise.all([p1, p2, ...]) -> one promise.
//  * Resolves with results array in INPUT order.
//  * Rejects with the FIRST failure reason (fail fast).
//  * Other promises still finish; results are just not reported.
//  * Pass an ARRAY, not separate arguments.
//  * Use for independent parallel tasks that must ALL succeed.
//  * Use allSettled when failures are acceptable per-item.
//  * Java equivalent: CompletableFuture.allOf().
//  * Real use: parallel setup, health checks, parallel API
//    calls in Playwright.
// =============================================================
