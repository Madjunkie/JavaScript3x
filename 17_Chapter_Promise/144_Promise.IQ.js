// =============================================================
//  TOPIC: PROMISE INTERVIEW QUESTIONS (IQ) - worked examples
//  This file contains the teacher's IQ practice snippets and
//  explains each one. Each commented snippet is a mini-question
//  you should be able to answer on the spot.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

// let p = new Promise(function (resolve, reject) {
//     resolve(42);
// });

// p.then(function (value) {
//     console.log("Answer:", value);
// });

// let p = new Promise(function (resolve, reject) {
//     reject("Something broke");
// });

// p.catch(function (err) {
//     console.log("Caught:", err);
// });

// let p = Promise.resolve(5);

// p.then(function (val) {
//     return val * 10;
// }).then(function (val) {
//     console.log("Result:", val);
// });

// Promise.resolve(1)
//     .then(function (val) {
//         console.log(val);
//         return val + 1;
//     })
//     .then(function (val) {
//         console.log(val);
//         return val + 1;
//     })
//     .then(function (val) {
//         console.log(val);
//     });

// Promise.resolve("start")
//     .then(function (val) {
//         console.log(val);
//         throw new Error("Broke at step 2");
//     })
//     .then(function () {
//         console.log("This will NOT run");
//     })
//     .catch(function (err) {
//         console.log("Caught:", err.message);
//     });


Promise.reject("Test failed")
    .then(function (data) {
        console.log("Data:", data);
    })
    .catch(function (err) {
        console.log("Error:", err);
    })
    .finally(function () {
        console.log("Cleanup done");
    });

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  Most snippets are commented out - they are practice
//  questions. Only the last one is active. Let us solve them
//  one by one (uncomment to try them yourself):
//
//  IQ1: resolve(42)
//    new Promise((resolve, reject) => resolve(42))
//    p.then(value => console.log("Answer:", value))
//    -> Answer: 42
//    Why: resolve(42) fulfills the promise; .then receives 42.
//
//  IQ2: reject("Something broke")
//    p.catch(err => console.log("Caught:", err))
//    -> Caught: Something broke
//    Why: rejection skips .then; .catch receives the reason.
//
//  IQ3: Promise.resolve(5) chained
//    p.then(val => val * 10).then(val => console.log("Result:", val))
//    -> Result: 50
//    Why: first .then returns 5*10=50; the next .then receives 50.
//
//  IQ4: counting chain
//    Promise.resolve(1)
//      .then(val => { console.log(val); return val + 1; })   // 1
//      .then(val => { console.log(val); return val + 1; })   // 2
//      .then(val => { console.log(val); })                   // 3
//    -> 1
//    -> 2
//    -> 3
//    Why: each .then passes its returned value to the next.
//
//  IQ5: throw inside a .then
//    Promise.resolve("start")
//      .then(val => { console.log(val); throw new Error("Broke at step 2"); })
//      .then(() => console.log("This will NOT run"))
//      .catch(err => console.log("Caught:", err.message))
//    -> start
//    -> Caught: Broke at step 2
//    Why: throwing inside .then REJECTS the chain; the next
//    .then is skipped; .catch handles the Error.
//
//  IQ6 (ACTIVE): reject + catch + finally
//    Promise.reject("Test failed")
//      .then(data => console.log("Data:", data))   // skipped
//      .catch(err => console.log("Error:", err))
//      .finally(() => console.log("Cleanup done"))
//
//    Expected output:
//      Error: Test failed
//      Cleanup done
//
//    Why: the promise is rejected, so .then is skipped, .catch
//    prints the reason, and .finally ALWAYS runs afterwards.
// =============================================================

// =============================================================
//  SECTION 2 - THE SAME IQ PROBLEMS, UNCOMMENTED AND RUNNABLE
//  (each prints the same output the commented original would)
// =============================================================

// IQ1 - resolve(42)
let p1 = new Promise(function (resolve, reject) {
    resolve(42);
});
p1.then(function (value) {
    console.log("IQ1 Answer:", value);
});
// -> IQ1 Answer: 42

// IQ2 - reject("Something broke")
let p2 = new Promise(function (resolve, reject) {
    reject("Something broke");
});
p2.catch(function (err) {
    console.log("IQ2 Caught:", err);
});
// -> IQ2 Caught: Something broke

// IQ3 - Promise.resolve(5) chained
let p3 = Promise.resolve(5);
p3.then(function (val) {
    return val * 10;
}).then(function (val) {
    console.log("IQ3 Result:", val);
});
// -> IQ3 Result: 50

// IQ4 - counting chain
Promise.resolve(1)
    .then(function (val) {
        console.log("IQ4:", val);
        return val + 1;
    })
    .then(function (val) {
        console.log("IQ4:", val);
        return val + 1;
    })
    .then(function (val) {
        console.log("IQ4:", val);
    });
// -> IQ4: 1
// -> IQ4: 2
// -> IQ4: 3

// IQ5 - throw inside a .then
Promise.resolve("start")
    .then(function (val) {
        console.log("IQ5:", val);
        throw new Error("Broke at step 2");
    })
    .then(function () {
        console.log("IQ5: This will NOT run");
    })
    .catch(function (err) {
        console.log("IQ5 Caught:", err.message);
    });
// -> IQ5: start
// -> IQ5 Caught: Broke at step 2

// =============================================================
//  SECTION 3 - COMMON BEGINNER MISTAKES (IQ style)
//  MISTAKE 1: reading the value from the promise itself.
//     Wrong:  console.log(p)        // Promise {...}, not 42
//     Right:  p.then(v => console.log(v))
//  MISTAKE 2: forgetting that throw inside .then rejects the
//     chain - the next .then is skipped.
//  MISTAKE 3: no .catch() on a rejecting chain - unhandled
//     rejection crashes Node.
//  MISTAKE 4: expecting .finally() to receive data - it gets
//     nothing; the value passes through.
// =============================================================

// =============================================================
//  SECTION 4 - BEST PRACTICES
//  * Read a promise's value with .then() / await, never by
//    logging the promise object.
//  * Always terminate chains with .catch().
//  * throw inside a handler is a rejection - use it to fail
//    fast.
//  * Use .finally() for cleanup that must run on both paths.
// =============================================================

// =============================================================
//  SECTION 5 - JAVA <-> JAVASCRIPT COMPARISON
//  These IQ patterns map to Java CompletableFuture idioms.
//
//  | JS snippet                  | Java equivalent                     |
//  |-----------------------------|-------------------------------------|
//  | new Promise(r => r(42))     | CompletableFuture.completedFuture(42) |
//  | promise.then(v => v * 10)   | future.thenApply(v -> v * 10)       |
//  | throw inside .then          | throw inside lambda / exceptionally |
//  | .catch(err => ...)          | .exceptionally(ex -> ...)           |
//  | .finally(() => cleanup)     | .whenComplete((v, ex) -> cleanup)   |
//
//  Similarities: chaining, transforming values, failure paths.
//  Differences: Java lambdas need types; JS is dynamic. Java
//  throws propagate synchronously inside the lambda; JS
//  rejection is a value flowing down the chain.
// =============================================================

// =============================================================
//  SECTION 6 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What prints?
//     Promise.resolve(5).then(v => console.log(v));
//     A: 5
//  Q2 (Beginner): What prints?
//     Promise.reject("x").then(v => console.log(v))
//                        .catch(e => console.log(e));
//     A: x  (then is skipped)
//  Q3 (Intermediate): What does `return val * 10` inside .then
//     do?
//     A: Creates a new promise resolved with val * 10, which
//        the next .then receives.
//  Q4 (Intermediate): What happens when a .then handler throws?
//     A: The returned promise rejects; subsequent .then()s are
//        skipped; the nearest .catch() handles it.
//  Q5 (Senior SDET): Why does a test fail on an unhandled
//     rejection?
//     A: Node crashes the process - the runner sees a crash,
//        and the test suite cannot continue cleanly. Always
//        attach .catch() or use try/await.
// =============================================================

// =============================================================
//  SECTION 7 - PRACTICE EXERCISES (IQ style)
//  3 EASY:
//    1. Predict: Promise.resolve("hi").then(v => console.log(v + "!"));
//    2. Predict: Promise.reject("no").catch(e => console.log(e.toUpperCase()));
//    3. Predict: Promise.resolve(2).then(v => v * v).then(v => console.log(v));
//  2 MEDIUM:
//    4. Predict the output of the counting chain with 4 steps.
//    5. Write a chain: resolve "user", append "-token", throw,
//       catch, and log the error message.
//  1 HARD:
//    6. Without running it, write the full output of:
//       Promise.resolve(1)
//         .then(v => { console.log(v); return v + 1; })
//         .then(v => { throw new Error("stop"); })
//         .then(v => console.log(v))
//         .catch(e => console.log(e.message))
//         .finally(() => console.log("end"));
// =============================================================

// =============================================================
//  SECTION 8 - MINI QUIZ (answers at the end)
//  1. Promise.resolve(42).then(v => v * 2) gives the next
//     handler: a) 42  b) 84  c) undefined                   -> b
//  2. A .then that throws: a) crashes  b) rejects the chain
//     c) is ignored                                          -> b
//  3. .catch receives: a) the value  b) the reason  c) both   -> b
//  4. .finally runs: a) after .then only  b) after .catch only
//     c) after either                                        -> c
//  5. Promise.reject("x").then(...) - the .then handler:
//     a) runs with "x"  b) is skipped  c) runs with undefined -> b
// =============================================================

// =============================================================
//  SECTION 9 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Assertion chains: API client promises carry the response;
//    .then lets you assert status and body in steps.
//  * Playwright: expect(...).toHaveText() returns a promise -
//    the IQ chains are the manual version of those awaits.
//  * Test setup with .finally() in afterEach guarantees
//    cleanup.
//  * Retry helpers use throw-inside-then to fail a chain and
//    catch to retry - the exact IQ5 pattern.
// =============================================================

// =============================================================
//  SECTION 10 - REVISION NOTES (one page)
//  * .then receives the resolved value.
//  * .catch receives the rejection reason.
//  * .finally runs on both paths, gets no data.
//  * return X inside .then -> next .then gets X.
//  * throw inside .then -> skips to .catch.
//  * console.log(promise) shows the object, not the value.
//  * Always end chains with .catch().
//  * Java equivalent: CompletableFuture thenApply/exceptionally.
// =============================================================
