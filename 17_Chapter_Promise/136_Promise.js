// =============================================================
//  TOPIC: PROMISES - the foundation of async JavaScript
//  A Promise is like a VENDING MACHINE receipt: you order
//  (start an async task), and later the machine either gives
//  you the snack (resolve) or tells you it is empty (reject).
//  This file explains the 3 states of a promise:
//    1. pending   - waiting
//    2. fulfilled - resolved successfully
//    3. rejected  - failed
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

let order = new Promise(function(resolve, reject){

        let foodready = false;
        if(foodready){
            resolve("Pizza is delivered!");
        }
        else{
            reject("Order cancelled");
        }


});

console.log(order);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  new Promise(function(resolve, reject){ ... })
//  - We create a Promise. The function inside is called the
//    EXECUTOR. JavaScript runs it IMMEDIATELY.
//  - resolve and reject are two special functions given to us
//    by JavaScript. We do NOT define them - we only call them.
//
//  let foodready = false;
//  - A flag deciding the outcome. The teacher set it to false
//    so the promise goes to the reject path.
//
//  if (foodready) { resolve("Pizza is delivered!"); }
//  - If the food is ready, we call resolve(...). That moves the
//    promise to the FULFILLED state and stores the value
//    "Pizza is delivered!" inside it.
//
//  else { reject("Order cancelled"); }
//  - If not ready, we call reject(...). That moves the promise
//    to the REJECTED state with the reason "Order cancelled".
//
//  console.log(order);
//  - We print the promise OBJECT itself. At this moment it is
//    already settled (rejected, because foodready = false), but
//    console.log still shows the promise, not the value inside.
//
//  Expected output of this line:
//    Promise { <rejected> 'Order cancelled' }
//
//  Why that output: a Promise is an OBJECT with a hidden
//  [[PromiseState]] and [[PromiseResult]]. We did not attach
//  .then() / .catch(), so the reason is never printed - only
//  the promise object itself appears.
//
//  IMPORTANT TEACHING POINT - the crash at the end of this
//  file is INTENTIONAL and comes from the original code:
//  the promise is rejected and NOBODY handles it. Modern Node
//  (v15+) treats an unhandled rejection as a fatal error:
//
//    node:internal/process/promises:392
//      UnhandledPromiseRejection: ... "Order cancelled"
//
//  This is a REAL problem in test code - an unhandled rejection
//  can crash a test runner. The fix is to attach .catch() (or
//  use await inside try/catch). Corrected version:
//
//    order.catch(function (reason) {
//        console.log("Caught:", reason);   // -> Caught: Order cancelled
//    });
//
//  The original teacher code is preserved as-is above; the
//  lesson is: ALWAYS handle rejections.
// =============================================================

// =============================================================
//  SECTION 2 - THE 3 STATES (memory picture)
//
//  new Promise(executor)
//        |
//        v
//     PENDING  --------------------> FULFILLED (resolve called)
//     (waiting)                        value stored
//        |
//        +---------------------------> REJECTED  (reject called)
//                                      reason stored
//
//  Once settled (fulfilled OR rejected) a promise NEVER changes
//  state again. resolve() and reject() can only be called once;
//  later calls are ignored.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES
// =============================================================

// Example 1: a fulfilled promise - resolve is called
let happyOrder = new Promise(function (resolve, reject) {
    resolve("Pizza is delivered!");
});
console.log("Ex1:", happyOrder);
// -> Ex1: Promise { 'Pizza is delivered!' }

// Example 2: use .then() to READ the resolved value
let weather = new Promise(function (resolve, reject) {
    resolve("Sunny");
});
weather.then(function (value) {
    console.log("Ex2: Weather is", value);
});
// -> Ex2: Weather is Sunny

// Example 3: use .catch() to READ the rejection reason
let ticket = new Promise(function (resolve, reject) {
    reject("No seats available");
});
ticket.catch(function (reason) {
    console.log("Ex3:", reason);
});
// -> Ex3: No seats available

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: a decision INSIDE the executor chooses the path
let payment = new Promise(function (resolve, reject) {
    let balance = 50;
    if (balance >= 100) {
        resolve("Payment successful");
    } else {
        reject("Insufficient balance");
    }
});
payment.then(function (msg) {
    console.log("Ex4:", msg);
}).catch(function (err) {
    console.log("Ex4:", err);
});
// -> Ex4: Insufficient balance

// Example 5: a promise used as the return value of a function -
// the real pattern used in APIs and automation
function bookCab() {
    return new Promise(function (resolve, reject) {
        let cabAvailable = true;
        if (cabAvailable) {
            resolve("Cab booked - driver on the way");
        } else {
            reject("No cabs nearby");
        }
    });
}
bookCab().then(function (msg) {
    console.log("Ex5:", msg);
}).catch(function (err) {
    console.log("Ex5:", err);
});
// -> Ex5: Cab booked - driver on the way
//
// (Note: rejection handlers run in a later microtask turn, so
//  Ex5 may print before Ex4 - that is normal microtask ordering,
//  not a bug.)

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE
//  A helper that wraps a decision into a promise, showing that
//  resolve/reject arguments become the .then()/.catch() values.
// =============================================================

function checkStock(item, stockCount) {
    return new Promise(function (resolve, reject) {
        if (stockCount > 0) {
            resolve(item + ": " + stockCount + " in stock");
        } else {
            reject(item + ": out of stock");
        }
    });
}
checkStock("Laptop", 3).then(function (msg) {
    console.log("Adv:", msg);
}).catch(function (err) {
    console.log("Adv:", err);
});
// -> Adv: Laptop: 3 in stock

checkStock("Mouse", 0).then(function (msg) {
    console.log("Adv:", msg);
}).catch(function (err) {
    console.log("Adv:", err);
});
// -> Adv: Mouse: out of stock

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting to call resolve or reject - the
//     promise stays PENDING forever and .then() never runs.
//     Wrong:  new Promise(function (res, rej) { })  // pending
//     Right:  new Promise(function (res, rej) { res("done"); })
//  MISTAKE 2: calling resolve AND reject - only the FIRST call
//     wins. A promise can settle only once.
//     Wrong:  res("ok"); rej("bad");   // "ok" wins, reject ignored
//     Right:  decide with if/else, call only ONE.
//  MISTAKE 3: logging the promise instead of the value:
//     console.log(order) shows Promise {...}, not "Order cancelled".
//     Use .then() / .catch() to see the value.
//  MISTAKE 4: rejecting without any .catch() - in modern Node
//     this crashes the process (exactly what the preserved
//     original code above demonstrates).
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Always return the promise from a function (bookCab pattern)
//    so callers can chain .then()/.catch().
//  * Always attach a .catch() - an unhandled rejection can crash
//    a Node.js process.
//  * Use if/else inside the executor to decide resolve vs reject.
//  * resolve(value) and reject(reason) accept any value.
//  * Do heavy/slow work inside the executor; the promise is the
//    "IOU" you hand back immediately.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Java has no built-in Promise; the closest modern equivalent
//  is CompletableFuture<T>. Both represent "a value that will
//  be available later".
//
//  | Concept              | JavaScript                    | Java                          |
//  |----------------------|-------------------------------|-------------------------------|
//  | Create async result  | new Promise((res, rej) => {}) | CompletableFuture.supplyAsync(() -> ...) |
//  | Success value        | resolve(value)                | future.complete(value)        |
//  | Failure reason       | reject(reason)                | future.completeExceptionally(ex) |
//  | Handle success       | promise.then(fn)              | future.thenAccept(fn)         |
//  | Handle failure       | promise.catch(fn)             | future.exceptionally(fn)      |
//  | Run when done        | promise.finally(fn)           | future.whenComplete(fn)       |
//
//  Similarities: both wrap a future value, both have success /
//  failure paths, both chain callbacks.
//  Differences: Java's CompletableFuture is typed (CompletableFuture<String>),
//  JavaScript promises carry any value. Java exceptions are
//  checked; JS rejections are plain values. Java uses threads /
//  fork-join pools; JS uses the single-threaded event loop.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What are the 3 states of a Promise?
//     A: pending, fulfilled (resolved), rejected.
//  Q2 (Beginner): What do resolve() and reject() do?
//     A: resolve settles the promise fulfilled with a value;
//        reject settles it rejected with a reason.
//  Q3 (Intermediate): Can a promise settle more than once?
//     A: No. The first settle wins; later calls are ignored.
//  Q4 (Intermediate): Why does console.log(promise) not print
//     the value?
//     A: The value lives inside the promise; you must read it
//        with .then()/.catch().
//  Q5 (Senior SDET): How do you avoid unhandled promise
//     rejections in test code?
//     A: Attach .catch() to every promise chain, or use
//        async/await inside try/catch so failures fail the test
//        with a clear message.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a promise that resolves with "Hello" and log the
//       value with .then().
//    2. Create a promise that rejects with "Too slow" and log
//       the reason with .catch().
//    3. Change foodready in the original code to true and
//       predict the output before running.
//  2 MEDIUM:
//    4. Write getTemperature() returning a promise; resolve
//       with "25C" and reject with "Sensor offline" based on a
//       boolean flag.
//    5. Chain .then() and .catch() on one promise and log both
//       paths clearly.
//  1 HARD:
//    6. Build a makeCoffee(type) function whose promise rejects
//       for "Espresso" (machine broken) and resolves otherwise;
//       call it twice and handle both outcomes.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. A promise starts in which state? a) fulfilled b) pending
//     c) rejected                                            -> b
//  2. Calling reject() moves the promise to: a) fulfilled
//     b) rejected  c) pending                                -> b
//  3. After resolve("ok") and reject("bad") on the same
//     promise, the value is: a) "ok"  b) "bad"  c) undefined -> a
//  4. To read a resolved value you use: a) .then()  b) .finally()
//     c) .all()                                               -> a
//  5. A promise that never settles is: a) fulfilled
//     b) rejected  c) pending forever                        -> c
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: page.waitForSelector(), page.waitForResponse()
//    and expect(...).toBeVisible() all work with promises -
//    every await hides a promise underneath.
//  * API automation: request calls (axios, fetch, supertest)
//    return promises; .then()/.catch() handle 2xx vs 5xx.
//  * Node.js: fs.promises API, database drivers - all promise
//    based.
//  * Test frameworks: hooks like beforeAll() can return a
//    promise so the runner waits for setup to finish.
//  * A Senior SDET wraps flaky operations in promises to build
//    retry/waits with clear pass/fail signals.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Promise = object representing a future value.
//  * 3 states: pending -> fulfilled | rejected (settled once).
//  * new Promise(executor); executor runs immediately with
//    resolve & reject functions.
//  * resolve(value) -> .then(fn) receives value.
//  * reject(reason) -> .catch(fn) receives reason.
//  * console.log(promise) prints the object, not the value.
//  * Only the FIRST settle counts; later calls are ignored.
//  * Always handle rejections - unhandled rejections crash
//    Node (the preserved original code demonstrates this).
//  * Java equivalent: CompletableFuture<T>.
//  * Real use: API calls, waits, test hooks, Playwright.
// =============================================================
