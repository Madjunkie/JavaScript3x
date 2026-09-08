// =============================================================
//  TOPIC: CALLBACKS - functions passed as arguments
//  A callback is a function you HAND to another function,
//  so that the other function can CALL IT BACK later.
//  This file shows 3 ways to pass a callback:
//    1. Named function
//    2. Anonymous function
//    3. Arrow function
//  All 3 produce the same behaviour - only the style differs.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

function placeOrder(item, callback){
    console.log("Order Placed....");
    callback();
}

// Define
function print() {
    console.log("Normal Fn - Done with the order");
}
// First Way
placeOrder("Burger", print);

// Sencond Way Anoy
placeOrder("Burger", function(){
    console.log("Order is ready!, pick it up!");
})

// Third Way - Arrow Fn
placeOrder("Burger", () => {
    console.log("Arrow Fn, I am also a function wihtout name!")
});

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  function placeOrder(item, callback) {
//      console.log("Order Placed....");
//      callback();          // <-- the callback is CALLED here
//  }
//  placeOrder receives TWO things: the item (a string) and
//  callback (a FUNCTION). Inside, it logs the order, then
//  invokes the function it was given. That is the whole idea:
//  "I will do my job, then call YOU back."
//
//  First Way - named function:
//  function print() { ... }
//  placeOrder("Burger", print);
//  print is passed WITHOUT parentheses - we hand over the
//  function itself, we do NOT run it. placeOrder runs it later.
//  (print() with parentheses would run it IMMEDIATELY - wrong!)
//
//  Second Way - anonymous function:
//  placeOrder("Burger", function(){ ... });
//  A function with no name, created on the spot.
//
//  Third Way - arrow function:
//  placeOrder("Burger", () => { ... });
//  The modern short form of the anonymous function.
//
//  Expected output (order of the three calls):
//    Order Placed....
//    Normal Fn - Done with the order
//    Order Placed....
//    Order is ready!, pick it up!
//    Order Placed....
//    Arrow Fn, I am also a function wihtout name!
//
//  Note: "wihtout" is a typo in the original teacher string -
//  preserved here exactly as it was.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: the callback receives a value from the function
function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}
greet("Madhu", function () {
    console.log("Callback ran after the greeting");
});
// -> Hello Madhu
// -> Callback ran after the greeting

// Example 2: arrow function as callback, with a message
function makeTea(stepDone) {
    console.log("Boiling water...");
    stepDone("water boiled");
}
makeTea(message => console.log("Done: " + message));
// -> Boiling water...
// -> Done: water boiled

// Example 3: callback receives the order id
function notify(orderId, callback) {
    console.log("Order #" + orderId + " received");
    callback(orderId);
}
notify(101, id => console.log("Email sent for order #" + id));
// -> Order #101 received
// -> Email sent for order #101

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: pass the item INTO the callback (the function
// decides what data the callback gets)
function prepareOrder(item, callback) {
    console.log("Preparing " + item + "...");
    callback(item);
}
prepareOrder("Pizza", (item) => {
    console.log(item + " is ready for pickup");
});
// -> Preparing Pizza...
// -> Pizza is ready for pickup

// Example 5: ASYNC callback - runs LATER, not immediately
function deliver(item, callback) {
    console.log("Delivering " + item + "...");
    setTimeout(() => {
        callback(item + " delivered");
    }, 1000);
}
deliver("Burger", message => console.log(message));
// -> Delivering Burger...
// -> (1 second later) Burger delivered
// Notice: code after deliver() runs FIRST; the callback waits.

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  Error-first callback - the Node.js convention:
//  callback(error, result). If error is null, all is well.
// =============================================================

function fetchOrder(id, callback) {
    if (id < 0) {
        callback("Error: invalid id", null);   // error case
    } else {
        callback(null, { id: id, item: "Burger" });  // success case
    }
}
fetchOrder(5, (err, order) => {
    if (err) {
        console.log(err);
    } else {
        console.log("Got order: " + order.item);
    }
});
// -> Got order: Burger

fetchOrder(-1, (err, order) => {
    if (err) {
        console.log(err);
    } else {
        console.log("Got order: " + order.item);
    }
});
// -> Error: invalid id

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: passing callback() instead of callback.
//     Wrong:  placeOrder("Burger", print());   // runs print NOW
//     Right:  placeOrder("Burger", print);     // passes the fn
//  MISTAKE 2: forgetting to CALL the callback inside the
//     function - the callback is passed but never invoked.
//     Wrong:  function placeOrder(item, cb){ console.log(item); }
//     Right:  ... { console.log(item); cb(); }
//  MISTAKE 3: expecting an async callback to run immediately.
//     setTimeout(fn, 0) still waits for the current code first:
// =============================================================

console.log("start");
setTimeout(() => console.log("inside timeout"), 0);
console.log("end");
// -> start
// -> end
// -> inside timeout      (even 0 ms runs AFTER the current code)

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Pass the function, never call it: print, not print().
//  * Use arrow functions for short inline callbacks.
//  * Follow the error-first convention callback(err, data) in
//    Node.js code.
//  * If a callback gets many parameters, use an object.
//  * Too many nested callbacks = "callback hell" - that is why
//    Promises and async/await exist (next chapters).
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  A JS callback is like a Java FUNCTIONAL INTERFACE +
//  lambda. placeOrder(item, callback) is similar to a method
//  that takes a Runnable or Consumer<String>.
//
//  | Concept            | JavaScript                     | Java                            |
//  |--------------------|--------------------------------|---------------------------------|
//  | Function as arg    | placeOrder("x", fn)           | placeOrder("x", () -> {...})    |
//  | No-arg callback    | () => console.log("hi")       | () -> System.out.println("hi")  |
//  | Callback w/ value  | item => console.log(item)     | item -> System.out.println(item)|
//  | Delay / timer      | setTimeout(fn, 1000)          | ScheduledExecutorService / Timer|
//  | Error-first        | cb(err, data)                 | try/catch + checked exceptions  |
//
//  Similarities: lambdas/arrows both shorten anonymous code;
//  both languages pass "behaviour" as an argument.
//  Differences: JS callbacks run on the event loop; Java
//  lambdas are usually synchronous unless you use threads.
//  Java prefers exceptions for errors; Node.js uses the
//  error-first callback pattern.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is a callback?
//     A: A function passed as an argument to another function,
//        to be called later.
//  Q2 (Beginner): Why print and not print()?
//     A: print passes the function; print() runs it now and
//        passes its result (undefined).
//  Q3 (Intermediate): What is an anonymous function vs arrow?
//     A: Both are functions without a name; arrow is the
//        shorter ES6 syntax.
//  Q4 (Intermediate): Why does setTimeout(fn, 0) still run
//     after the code below it?
//     A: setTimeout is asynchronous - the callback is queued
//        and runs only after the current stack finishes.
//  Q5 (Senior SDET): What is callback hell and how do you
//     avoid it?
//     A: Deeply nested callbacks become unreadable; use
//        Promises, async/await, or named functions.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Write notify(callback) that logs "Sending..." then
//       calls the callback.
//    2. Call placeOrder with an anonymous function that logs
//       "Pickup at counter 2".
//    3. Call placeOrder with an arrow function that logs your
//       name.
//  2 MEDIUM:
//    4. Rewrite placeOrder so it passes item to the callback,
//       then log "Burger ready".
//    5. Use setTimeout with a callback to print "Delivered"
//       after 1 second.
//  1 HARD:
//    6. Write processSteps(steps, callback) that runs each
//       step (console.log each) and calls the callback at the
//       end - a mini pipeline.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. A callback is: a) a function passed to another function
//     b) a loop  c) a data type                              -> a
//  2. placeOrder("Burger", print) runs print: a) now
//     b) later, inside placeOrder  c) never                  -> b
//  3. placeOrder("Burger", print()) passes: a) the function
//     b) its result  c) an error                             -> b
//  4. Arrow function: a) shorter anonymous fn  b) a loop
//     c) a class                                             -> a
//  5. setTimeout(fn, 0) runs fn: a) immediately
//     b) after current code finishes  c) never               -> b
// =============================================================

// =============================================================
//  YOUR TEACHER'S PLAYWRIGHT PREVIEW (preserved)
// =============================================================

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });


test('has title', async ({ page }) => {

});

// =============================================================
//  SECTION 11 - THE PLAYWRIGHT PREVIEW, EXPLAINED
//  test('has title', async ({ page }) => { ... }) is a REAL
//  Playwright test - and it is a CALLBACK in disguise:
//  you hand test() a function, and Playwright's runner calls
//  it later, giving it a page object.
//
//  What is wrong here:
//  test is NOT defined in plain Node.js. It is injected by
//  Playwright's test runner. Running this file with
//  `node 128_Callback.js` prints the callback output, then
//  throws: ReferenceError: test is not defined.
//
//  Corrected version - save as a .spec.js file and run with
//  `npx playwright test` (this cannot run under plain node):
//
//  const { test, expect } = require('@playwright/test');
//
//  test('has title', async ({ page }) => {
//      await page.goto('https://playwright.dev/');
//      await expect(page).toHaveTitle(/Playwright/);
//  });
//
//  Why it works: require() imports test and expect from the
//  Playwright package, and the runner calls your arrow
//  function with a page fixture - same "call me back later"
//  idea as placeOrder, but asynchronously.
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: test(), page.goto(), expect() are all
//    callback-style - you pass functions the runner calls.
//  * Cypress: cy.then(callback), cy.intercept(...).as(...)
//  * Node.js: fs.readFile(path, callback), http.get(url, cb)
//  * Express: app.get("/route", (req, res) => ...) - the
//    handler IS a callback.
//  * Every async automation step waits on a callback or a
//    Promise - callbacks are the foundation of the whole
//    Node.js + Playwright stack.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Callback = function passed as an argument, called later.
//  * Pass the function: placeOrder("x", print); NOT print().
//  * 3 styles: named, anonymous function(){}, arrow () => {}.
//  * The receiving function decides WHEN to call it back.
//  * Async callbacks (setTimeout, fs, Playwright) run AFTER
//    the current code - order matters.
//  * Error-first pattern: callback(err, data).
//  * Deep nesting = callback hell -> Promises -> async/await.
//  * Playwright test() is a callback API with a page fixture.
//  * Real use: timers, file/API calls, Express handlers,
//    Playwright/Cypress tests.
// =============================================================
