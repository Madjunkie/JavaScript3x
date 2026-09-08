// =============================================================
//  TOPIC: Promise.allSettled - wait for EVERY result, pass or
//  fail
//  allSettled is like a teacher grading a whole class: you get
//  a report card for EVERY student, whether they passed or
//  failed. No fail-fast - nothing is skipped.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

Promise.allSettled([
    Promise.resolve("Test A Passed!"),
    Promise.reject("Test B failed"),
    Promise.resolve("Test C passed")
]).then(function (results) {
    results.forEach(function (r, i) {
        console.log("Test " + (i + 1) + ":", r.status, "-", r.value || r.reason);
    });
})
// This is like a test report — you want results for ALL tests, not just stop at the first failure.

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  Promise.allSettled([ ... ])
//  - Takes an array of promises. Unlike Promise.all, it NEVER
//    rejects: it waits until EVERY promise settles (fulfilled
//    OR rejected) and resolves with an array of result objects.
//
//  Each result object looks like:
//    { status: "fulfilled", value: "..." }   OR
//    { status: "rejected",  reason: "..." }
//
//  Input promises:
//    Promise.resolve("Test A Passed!")  -> fulfilled
//    Promise.reject("Test B failed")    -> rejected
//    Promise.resolve("Test C passed")   -> fulfilled
//
//  .then(function (results) { results.forEach(...) })
//  - results is the array of 3 report-card objects, in input
//    order.
//
//  r.status - "fulfilled" or "rejected".
//  r.value || r.reason
//  - For fulfilled entries, r.value holds the value and r.reason
//    is undefined -> prints the value.
//  - For rejected entries, r.reason holds the reason and r.value
//    is undefined -> prints the reason.
//  - The || trick picks whichever exists. (For the rejected
//    entry, r.value is undefined, which is falsy, so r.reason
//    is used.)
//
//  Expected output:
//    Test 1: fulfilled - Test A Passed!
//    Test 2: rejected - Test B failed
//    Test 3: fulfilled - Test C passed
//
//  The teacher's comment is exactly right: this is a test
//  report - you get a row for EVERY test, even failed ones.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: inspect the raw result objects
Promise.allSettled([
    Promise.resolve(10),
    Promise.reject("boom")
]).then(function (results) {
    console.log("Ex1:", results);
});
// -> Ex1: [
//      { status: 'fulfilled', value: 10 },
//      { status: 'rejected', reason: 'boom' }
//    ]

// Example 2: count pass and fail
Promise.allSettled([
    Promise.resolve("ok"),
    Promise.reject("bad"),
    Promise.resolve("ok")
]).then(function (results) {
    let passed = results.filter(function (r) { return r.status === "fulfilled"; }).length;
    let failed = results.length - passed;
    console.log("Ex2: passed =", passed, "| failed =", failed);
});
// -> Ex2: passed = 2 | failed = 1

// Example 3: always resolves - .catch() is never needed here
Promise.allSettled([
    Promise.reject("X"),
    Promise.reject("Y")
]).then(function (results) {
    console.log("Ex3: still got", results.length, "results");
});
// -> Ex3: still got 2 results

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: a test-runner report - print each with its status
let testPromises = [
    Promise.resolve("Login test passed"),
    Promise.reject("Search test failed"),
    Promise.resolve("Logout test passed"),
    Promise.reject("Cart test failed")
];
Promise.allSettled(testPromises).then(function (results) {
    results.forEach(function (r, i) {
        let outcome = r.status === "fulfilled" ? "PASS" : "FAIL";
        let detail = r.status === "fulfilled" ? r.value : r.reason;
        console.log("Ex4 Test " + (i + 1) + " [" + outcome + "]:", detail);
    });
});
// -> Ex4 Test 1 [PASS]: Login test passed
// -> Ex4 Test 2 [FAIL]: Search test failed
// -> Ex4 Test 3 [PASS]: Logout test passed
// -> Ex4 Test 4 [FAIL]: Cart test failed

// Example 5: allSettled vs all comparison side by side
let mixed = [
    Promise.resolve("A ok"),
    Promise.reject("B down"),
    Promise.resolve("C ok")
];
Promise.allSettled(mixed).then(function (all) {
    console.log("Ex5 allSettled count:", all.length);
});
Promise.all(mixed).then(function (all) {
    console.log("Ex5 all resolved:", all);
}).catch(function (err) {
    console.log("Ex5 all failed fast:", err);
});
// -> Ex5 allSettled count: 3
// -> Ex5 all failed fast: B down

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  A realistic suite run: run 4 async test steps, collect
//  EVERY result into a report, and produce a summary.
// =============================================================

function runAsyncTest(name, ok) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (ok) {
                resolve(name + " PASSED");
            } else {
                reject(name + " FAILED: element not found");
            }
        }, 100);
    });
}

let suite = [
    runAsyncTest("Login", true),
    runAsyncTest("Search", false),
    runAsyncTest("Checkout", true),
    runAsyncTest("Report", false)
];

Promise.allSettled(suite).then(function (results) {
    let passed = 0;
    console.log("Adv TEST REPORT");
    results.forEach(function (r, i) {
        if (r.status === "fulfilled") {
            passed++;
            console.log("  [" + (i + 1) + "] PASS:", r.value);
        } else {
            console.log("  [" + (i + 1) + "] FAIL:", r.reason);
        }
    });
    console.log("Adv SUMMARY:", passed + "/" + results.length + " passed");
});
// -> Adv TEST REPORT
// ->   [1] PASS: Login PASSED
// ->   [2] FAIL: Search FAILED: element not found
// ->   [3] PASS: Checkout PASSED
// ->   [4] FAIL: Report FAILED: element not found
// -> Adv SUMMARY: 2/4 passed
// (every test is reported - the classic automation report)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: using r.value for rejected entries - it is
//     undefined; the reason lives in r.reason.
//     Wrong:  r.value  (undefined for rejections)
//     Right:  r.status === "fulfilled" ? r.value : r.reason
//  MISTAKE 2: adding .catch() to allSettled - it never rejects,
//     so .catch() never runs.
//  MISTAKE 3: expecting an array of plain values - allSettled
//     gives objects { status, value | reason }.
//  MISTAKE 4: using allSettled when you NEED fail-fast
//     behavior - that is Promise.all's job.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Use allSettled for reports, data collection, and cleanup
//    where every outcome matters.
//  * Always branch on r.status before reading value/reason.
//  * Use Promise.all for "must all succeed" (setup, health
//    checks) and allSettled for "report everything".
//  * Build summaries (passed/total) from the results array.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  allSettled is closest to running tasks and collecting each
//  result with try/catch per task - Java has no direct
//  built-in equivalent (CompletableFuture.allOf fails fast and
//  returns Void).
//
//  | Concept            | JavaScript                     | Java                          |
//  |--------------------|--------------------------------|-------------------------------|
//  | Collect all        | Promise.allSettled([...])     | loop + future.get() per item  |
//  | Per-item outcome   | r.status / r.value / r.reason | try/catch around get()        |
//  | Wait for all       | .then(results => ...)         | CompletableFuture.allOf(...).join() |
//  | Fail fast          | Promise.all (separate)        | allOf throws on first failure |
//
//  Similarities: both let you process each task's outcome
//  individually.
//  Differences: allSettled is built-in and never rejects; in
//  Java you must manually catch each future.get(). JS result
//  objects carry status; Java throws exceptions you catch.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does Promise.allSettled return?
//     A: A promise that resolves with an array of result
//        objects { status, value | reason } for every input.
//  Q2 (Beginner): Does allSettled ever reject?
//     A: No. It always resolves once every promise settles.
//  Q3 (Intermediate): How do you tell fulfilled from rejected
//     results?
//     A: Check r.status === "fulfilled" (value) vs
//        "rejected" (reason).
//  Q4 (Intermediate): allSettled vs Promise.all - when to use
//     which?
//     A: all = fail fast, all must succeed (setup). allSettled =
//        report every outcome (test runs).
//  Q5 (Senior SDET): How would you build a test report with
//     allSettled?
//     A: Map each test case to a promise, allSettled them,
//       iterate results, tally passed/failed, and log a
//       summary - every failure is preserved for the report.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. allSettled over two resolved promises; print statuses.
//    2. allSettled over one rejected promise; print the reason.
//    3. Count fulfilled vs rejected from a mixed array.
//  2 MEDIUM:
//    4. Build a report for 4 promises (2 pass, 2 fail) like the
//       Advanced example.
//    5. Write a function that returns a summary string
//       "X/Y passed" for any array of promises.
//  1 HARD:
//    6. Create a parallel data-loader that fetches 5 users (some
//       fail), returns only the successful ones, and logs the
//       failed reasons.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. allSettled resolves with: a) first value  b) an array of
//     result objects  c) nothing                             -> b
//  2. A rejected entry's object has: a) r.value  b) r.reason
//     c) r.error                                              -> b
//  3. allSettled with one rejection: a) rejects  b) still
//     resolves with all results  c) hangs                    -> b
//  4. r.status can be: a) "fulfilled"/"rejected"
//     b) "pending"/"done"  c) "ok"/"error"                   -> a
//  5. For reports where every test result matters, use:
//     a) Promise.all  b) Promise.allSettled  c) Promise.race  -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test reports: collect pass/fail for every case - the
//    teacher's exact example is a test report.
//  * Parallel API checks: hit 10 endpoints, keep every status.
//  * Cleanup tasks: delete users/data - allSettled ensures each
//    deletion is attempted and failures are logged, not fatal.
//  * Smoke suites: run all checks, report every failure instead
//    of stopping at the first.
//  * Playwright: run multiple independent assertions/flows in
//    parallel and merge results into one report.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * allSettled waits for EVERY promise - pass or fail.
//  * Never rejects; always resolves with result objects.
//  * Result: { status: "fulfilled", value } |
//            { status: "rejected",  reason }
//  * Branch on r.status before reading value/reason.
//  * Results stay in input order.
//  * Use for reports, cleanup, data collection.
//  * Use Promise.all for fail-fast "must succeed" tasks.
//  * Java: no direct equivalent - per-item try/catch.
//  * Real use: test reports, smoke suites, parallel cleanup.
// =============================================================
