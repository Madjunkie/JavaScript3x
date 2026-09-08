// =============================================================
//  TOPIC: ASYNCHRONOUS CALLBACKS
//  An asynchronous callback does NOT run immediately.
//  It is scheduled and runs LATER - after the current code
//  finishes. setTimeout is the simplest way to see this.
//  The program does NOT wait at the setTimeout line - it
//  keeps running, and the callback is called back when the
//  timer expires.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

console.log("Test 1: started");

setTimeout(function () {
    console.log("Test 2 : API response received!")
}, 5000);

console.log("Test 3: Moving to next last");

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  console.log("Test 1: started");
//  Runs immediately. Prints the first line.
//
//  setTimeout(function () { ... }, 5000);
//  setTimeout is a built-in Node.js / browser function.
//  It takes TWO arguments:
//    1. A callback function (what to do later)
//    2. A delay in milliseconds (5000 ms = 5 seconds)
//  JavaScript does NOT stop here. It hands the callback to the
//  "event loop", which will run it after 5 seconds - but only
//  AFTER all the current code has finished.
//
//  console.log("Test 3: Moving to next last");
//  Runs immediately, right after scheduling the timer.
//  This is why the output is NOT in number order:
//
//  Expected output:
//    Test 1: started
//    Test 3: Moving to next last      <- 2 is missing here
//    (5 seconds later)
//    Test 2 : API response received!  <- the callback runs last
//
//  WHY? Because the callback is asynchronous - the main code
//  does not wait for it. This is exactly how a real API call
//  behaves: you send the request, the rest of the test keeps
//  moving, and the response arrives later.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: shorter delay - see the order clearly
console.log("B1: first");
setTimeout(function () {
    console.log("B1: inside the timer");
}, 1000);
console.log("B1: last");
// -> B1: first
// -> B1: last
// -> (1 second later) B1: inside the timer

// Example 2: arrow function as the async callback
setTimeout(() => console.log("B2: arrow callback ran"), 500);
console.log("B2: scheduled, moving on...");
// -> B2: scheduled, moving on...
// -> (0.5 second later) B2: arrow callback ran

// Example 3: two timers - they run in delay order
setTimeout(() => console.log("B3: 2-second timer"), 2000);
setTimeout(() => console.log("B3: 1-second timer"), 1000);
console.log("B3: both timers scheduled");
// -> B3: both timers scheduled
// -> B3: 1-second timer
// -> B3: 2-second timer

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: simulate a slow API call with a fake response
function fetchFakeApi(callback) {
    console.log("Fetching data...");
    setTimeout(function () {
        callback({ status: 200, data: "login token" });
    }, 1500);
}
fetchFakeApi(function (response) {
    console.log("API done -> " + response.status + " " + response.data);
});
// -> Fetching data...
// -> (1.5 seconds later) API done -> 200 login token

// Example 5: pass the delay as a parameter (reusable)
function waitAndSay(message, delayMs) {
    setTimeout(function () {
        console.log(message);
    }, delayMs);
}
waitAndSay("Element is visible now", 2000);
console.log("Waiting for the element...");
// -> Waiting for the element...
// -> (2 seconds later) Element is visible now

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  The event loop in action: a timer with 0 ms still runs
//  AFTER the current code. 0 ms means "as soon as possible",
//  not "right now".
// =============================================================

console.log("A1: start");
setTimeout(() => console.log("A2: 0ms timer callback"), 0);
console.log("A3: end");
// -> A1: start
// -> A3: end
// -> A2: 0ms timer callback
// (the callback is queued; it runs only after A3)

// Chained async steps - one callback schedules the next:
setTimeout(function () {
    console.log("A4: step 1 done");
    setTimeout(function () {
        console.log("A5: step 2 done");
    }, 1000);
}, 1000);
console.log("A6: both steps scheduled");
// -> A6: both steps scheduled
// -> (1 second later) A4: step 1 done
// -> (1 more second later) A5: step 2 done

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: expecting code after setTimeout to wait.
//     Wrong:  setTimeout(() => console.log("A"), 1000);
//             console.log("B");           // B prints FIRST
//     Right:  put what depends on the timer INSIDE the callback.
//  MISTAKE 2: thinking the delay is exact.
//     setTimeout(fn, 1000) means "at least 1000 ms" - the real
//     time depends on the event loop's current workload.
//  MISTAKE 3: reading a variable that will change before the
//     callback runs.
//     Wrong:  for (var i = 0; i < 3; i++) {
//               setTimeout(() => console.log(i), 100); // 3,3,3
//             }
//     Right:  use let (block scope) or capture the value:
//             for (let i = 0; i < 3; i++) { ... } // 0,1,2
//  MISTAKE 4: forgetting that async callbacks in tests need
//     waiting (await / done / expect.poll) - a plain callback
//     may run AFTER the test already finished.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Never put code that depends on the async result AFTER
//    the async call - put it inside the callback (or use
//    Promise/async-await, next chapters).
//  * Use const for functions/values that never change.
//  * Prefer arrow functions for short callbacks.
//  * For real waits in automation, use Playwright's built-in
//    auto-waiting instead of hard-coded setTimeout - it is
//    faster and more reliable than sleeping.
//  * When testing async code, await the promise or use a
//    timeout-based assertion (expect.poll / waitFor).
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  setTimeout is closest to Java's ScheduledExecutorService
//  or Timer. Java's equivalent is also asynchronous but uses
//  threads, not an event loop.
//
//  | Concept           | JavaScript                  | Java                                   |
//  |-------------------|-----------------------------|----------------------------------------|
//  | Delay a task      | setTimeout(fn, 1000)         | scheduler.schedule(task, 1, SECONDS)  |
//  | Run later         | callback in event loop      | Runnable on a thread pool              |
//  | Block current code| No - keeps running          | Usually no (scheduler is async too)    |
//  | Repeat a task     | setInterval(fn, 1000)       | scheduler.scheduleAtFixedRate(...)    |
//  | Cancel a task     | clearTimeout(id)            | future.cancel(true)                    |
//
//  Similarities: both run a task after a delay without
//  blocking the main flow.
//  Differences: JS runs everything on ONE thread with an
//  event loop; Java runs the task on a separate thread.
//  JS timers are lightweight and fire-and-forget; Java
//  futures can be cancelled and awaited.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does setTimeout do?
//     A: It schedules a callback to run after a delay (ms),
//        without blocking the code that follows.
//  Q2 (Beginner): Why does "Test 3" print before "Test 2"?
//     A: Because setTimeout is async - the main code continues
//        and the callback runs later, after 5 seconds.
//  Q3 (Intermediate): What is the event loop?
//     A: The mechanism that checks the queue of pending
//        callbacks and runs them only when the main code
//        (call stack) is empty.
//  Q4 (Intermediate): setTimeout(fn, 0) - does it run now?
//     A: No. It is queued and runs after the current code
//        finishes, even at 0 ms.
//  Q5 (Senior SDET): How do you wait for an async response in
//     an automation framework without flaky sleeps?
//     A: Use polling/auto-waiting (Playwright expect, WebDriver
//        waits) or await a Promise - never fixed setTimeout
//        sleeps in real tests.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Print "start", schedule a 1-second timer that prints
//       "timer", then print "end". Predict the order.
//    2. Write waitForMessage(msg, ms) that prints msg after ms
//       milliseconds.
//    3. Schedule two timers with different delays and observe
//       which fires first.
//  2 MEDIUM:
//    4. Write a fake API function getToken(callback) that
//       returns { token: "abc123" } after 1 second, and print
//       the token in the callback.
//    5. Chain two timers: after 1 second print "step 1", then
//       schedule another timer that prints "step 2".
//  1 HARD:
//    6. Write a small retry: retry(fn, attempts, delay) that
//       calls fn() and, while it returns false, tries again
//       after a delay, up to attempts times - using timers.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. Code after setTimeout runs: a) after the delay
//     b) immediately  c) never                                -> b
//  2. setTimeout(fn, 5000) waits exactly 5000 ms:
//     a) yes, always  b) at least ~5000 ms  c) never          -> b
//  3. The event loop runs a callback: a) in the middle of the
//     current code  b) after the current code finishes
//     c) on another CPU                                        -> b
//  4. setTimeout(fn, 0) executes fn: a) instantly, before the
//     next line  b) after the current code  c) never           -> b
//  5. Which is the async part of the original file?
//     a) console.log("Test 1")  b) the setTimeout callback
//     c) console.log("Test 3")                                 -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * API tests: the response arrives asynchronously - callbacks
//    (or promises) deliver it when ready, like the fake API
//    above.
//  * Playwright: page.waitForResponse(), page.waitForSelector()
//    are the auto-waiting, framework-grade versions of "wait
//    then do something".
//  * Cypress: commands are queued and run asynchronously;
//    cy.intercept() + cy.wait() waits for network responses.
//  * Node.js: fs.readFile, http.get, database drivers - all
//    use async callbacks so the server keeps serving requests.
//  * Understanding "this line runs before the callback" is the
//    #1 prerequisite for debugging async test failures.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * Async callback = runs LATER, not immediately.
//  * setTimeout(fn, ms) schedules; it does not block.
//  * Output order: main code first, callbacks after.
//  * Even 0 ms timers wait for the current code.
//  * The event loop runs queued callbacks when the stack is
//    empty.
//  * Real API calls behave like setTimeout: request now,
//    response later.
//  * Never depend on code AFTER the async call - put dependent
//    work inside the callback or await it.
//  * Real use: API responses, file I/O, Playwright waits,
//    Cypress network waits.
// =============================================================
