// =============================================================
//  TOPIC: PROMISE IQ #2 - resolve, reject, all, allSettled
//  A second set of interview-style snippets - this time about
//  the COMBINATOR functions (all / allSettled) and quick
//  resolve/reject one-liners.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

// Promise.resolve("Quick win").then(function (msg) {
//     console.log(msg);
// });

// Promise.reject("Quick loss").catch(function (msg) {
//     console.log(msg);
// });

// let t1 = Promise.resolve("Login: PASS");
// let t2 = Promise.resolve("Search: PASS");
// let t3 = Promise.resolve("Logout: PASS");

// Promise.all([t1, t2, t3]).then(function (results) {
//     console.log(results);
// });

// let t1 = Promise.resolve("PASS");
// let t2 = Promise.reject("FAIL");
// let t3 = Promise.resolve("PASS");

// Promise.all([t1, t2, t3])
//     .then(function (r) { console.log("All:", r); })
//     .catch(function (err) { console.log("Stopped:", err); });


Promise.allSettled([
    Promise.resolve("API 200"),
    Promise.reject("API 500"),
    Promise.resolve("API 201")
]).then(function (results) {
    results.forEach(function (r) {
        let val = r.status === "fulfilled" ? r.value : r.reason;
        console.log(r.status + " → " + val);
    });
});

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  Like 144, the snippets are mostly commented out for
//  practice. Only the final allSettled block is active.
//
//  IQ1: Promise.resolve("Quick win")
//    -> Quick win
//  IQ2: Promise.reject("Quick loss").catch(...)
//    -> Quick loss
//  IQ3: all three resolve
//    Promise.all([t1, t2, t3])
//    -> [ 'Login: PASS', 'Search: PASS', 'Logout: PASS' ]
//  IQ4: one rejects
//    Promise.all([t1, t2, t3]) with t2 rejected
//    -> Stopped: FAIL
//    (.then is skipped - fail fast)
//
//  ACTIVE - IQ5: allSettled
//  Promise.allSettled([API 200, API 500, API 201])
//  - Every result is reported. For fulfilled entries we read
//    r.value; for the rejected one we read r.reason.
//    results.forEach(function (r) {
//        let val = r.status === "fulfilled" ? r.value : r.reason;
//        console.log(r.status + " → " + val);
//    });
//
//  Expected output:
//    fulfilled → API 200
//    rejected → API 500
//    fulfilled → API 201
//
//  Why: allSettled never rejects - it returns one object per
//  input, and the ternary picks the right field per status.
// =============================================================

// =============================================================
//  SECTION 2 - THE SAME IQ PROBLEMS, UNCOMMENTED AND RUNNABLE
// =============================================================

// IQ1 - quick resolve
Promise.resolve("Quick win").then(function (msg) {
    console.log("IQ1:", msg);
});
// -> IQ1: Quick win

// IQ2 - quick reject
Promise.reject("Quick loss").catch(function (msg) {
    console.log("IQ2:", msg);
});
// -> IQ2: Quick loss

// IQ3 - all resolve
let iq3t1 = Promise.resolve("Login: PASS");
let iq3t2 = Promise.resolve("Search: PASS");
let iq3t3 = Promise.resolve("Logout: PASS");

Promise.all([iq3t1, iq3t2, iq3t3]).then(function (results) {
    console.log("IQ3:", results);
});
// -> IQ3: [ 'Login: PASS', 'Search: PASS', 'Logout: PASS' ]

// IQ4 - one rejects: fail fast
let iq4t1 = Promise.resolve("PASS");
let iq4t2 = Promise.reject("FAIL");
let iq4t3 = Promise.resolve("PASS");

Promise.all([iq4t1, iq4t2, iq4t3])
    .then(function (r) { console.log("IQ4 All:", r); })
    .catch(function (err) { console.log("IQ4 Stopped:", err); });
// -> IQ4 Stopped: FAIL
// (the .then is skipped entirely - Promise.all fails fast)

// =============================================================
//  SECTION 3 - COMMON BEGINNER MISTAKES (IQ style)
//  MISTAKE 1: mixing up all vs allSettled - all stops at the
//     first failure; allSettled reports everything.
//  MISTAKE 2: reading r.value on a rejected allSettled entry
//     (undefined) - use the status ternary.
//  MISTAKE 3: forgetting the array brackets in
//     Promise.all(p1, p2) - it must be [p1, p2].
//  MISTAKE 4: expecting allSettled to need .catch() - it
//     never rejects.
// =============================================================

// =============================================================
//  SECTION 4 - BEST PRACTICES
//  * Use allSettled for test reports and cleanup.
//  * Use all for fail-fast setup and health checks.
//  * Always branch on r.status before reading value/reason.
//  * Keep the ternary pattern (status === "fulfilled"
//    ? value : reason) handy - it appears in every report.
// =============================================================

// =============================================================
//  SECTION 5 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | JS snippet                  | Java equivalent                     |
//  |-----------------------------|-------------------------------------|
//  | Promise.resolve("x")        | CompletableFuture.completedFuture("x") |
//  | Promise.reject("y")         | failedFuture(new RuntimeException("y")) |
//  | Promise.all([...])          | CompletableFuture.allOf(...)        |
//  | Promise.allSettled([...])   | per-item try/catch around get()     |
//  | r.status/r.value/r.reason   | try { f.get() } catch (Exception e) |
//
//  Similarities: both wait for a group of async tasks and let
//  you inspect each outcome.
//  Differences: allSettled is a built-in that never fails; in
//  Java you build it manually with try/catch per future. Java
//  futures are typed; JS results are dynamic objects.
// =============================================================

// =============================================================
//  SECTION 6 - INTERVIEW QUESTIONS
//  Q1 (Beginner): Promise.all([...]) with one rejection:
//     A: It rejects with that reason; .then is skipped.
//  Q2 (Beginner): Promise.allSettled([...]) with one rejection:
//     A: It still resolves with an object per promise; the
//        rejected one has status "rejected" and a reason.
//  Q3 (Intermediate): Which do you use for a test report?
//     A: allSettled - every test result is reported even if
//        some fail.
//  Q4 (Intermediate): What is the result object shape of
//     allSettled?
//     A: { status: "fulfilled", value } or
//        { status: "rejected", reason }.
//  Q5 (Senior SDET): How would you parallelize a smoke suite?
//     A: Map each check to a promise, run allSettled, tally
//       results, and report - failures are collected, not
//       fatal, so the report shows every service's state.
// =============================================================

// =============================================================
//  SECTION 7 - PRACTICE EXERCISES (IQ style)
//  3 EASY:
//    1. Predict: Promise.all([resolve("a"), resolve("b")]).
//    2. Predict: Promise.all([resolve("a"), reject("b")]).
//    3. Predict: Promise.allSettled([resolve("a"), reject("b")]).
//  2 MEDIUM:
//    4. Write a health-check runner that uses allSettled over
//       auth/db/cache and prints each status.
//    5. Convert the allSettled report to count passes and
//       failures and print a summary.
//  1 HARD:
//    6. Write a function compareCombinators(promises) that runs
//       BOTH Promise.all and Promise.allSettled on the same
//       input and logs the difference in behavior.
// =============================================================

// =============================================================
//  SECTION 8 - MINI QUIZ (answers at the end)
//  1. Promise.all rejects when: a) all reject  b) one rejects
//     c) never                                              -> b
//  2. allSettled result for a fulfilled promise contains:
//     a) r.reason  b) r.value  c) r.error                   -> b
//  3. The active original snippet prints how many lines?
//     a) 2  b) 3  c) 1                                      -> b
//  4. "rejected → API 500" comes from which field?
//     a) r.value  b) r.reason  c) r.body                    -> b
//  5. To fail a suite fast on setup failure, use:
//     a) allSettled  b) all  c) race                        -> b
// =============================================================

// =============================================================
//  SECTION 9 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Smoke tests: check auth, db, cache in parallel and report
//    each service - the exact allSettled pattern here.
//  * API suites: run many endpoints, keep every status code.
//  * Parallel test-data creation: all() for "must succeed",
//    allSettled() for "report what happened".
//  * Reporting frameworks: every assertion becomes a promise
//    result; allSettled assembles the final report.
// =============================================================

// =============================================================
//  SECTION 10 - REVISION NOTES (one page)
//  * Promise.resolve(x) / Promise.reject(y) - quick one-liners.
//  * all([...]): resolve with all values, reject on FIRST
//    failure (fail fast).
//  * allSettled([...]): never rejects; one object per input.
//  * Result: { status: "fulfilled", value } | { status:
//    "rejected", reason }.
//  * Ternary pattern: status === "fulfilled" ? value : reason.
//  * all = must succeed; allSettled = report everything.
//  * Java: allOf() / per-item try-catch.
//  * Real use: smoke checks, test reports, parallel API tests.
// =============================================================
