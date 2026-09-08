// =============================================================
//  TOPIC: CALLBACKS - part 2
//  More callback practice with TWO examples:
//    1. A fake test() that mimics Playwright's signature
//       (name + async function with a page parameter)
//    2. A real-life "store" story - callback as a notification
//  Both show the same idea: "do your job, then call me back."
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

function test(dadad, callMewhenDone){
    console.log("Hi start the Testcase");
    callMewhenDone();
}

test("Verify the login page is working", async (page) =>{

});

function garimaStory(item, callMeWhenStoreIsEmpty){
    console.log("Store is busy!")
    //....
    console.log("Store is empty!")
    callMeWhenStoreIsEmpty();
}

garimaStory("starting shoppping", ()=>{
     console.log("lets start shopping....")
});

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  function test(dadad, callMewhenDone) {
//      console.log("Hi start the Testcase");
//      callMewhenDone();
//  }
//  This is a SIMPLIFIED version of Playwright's test().
//  - dadad           -> the test description (a string)
//  - callMewhenDone  -> the callback (a function)
//  It logs "Hi start the Testcase", then invokes the callback.
//
//  test("Verify the login page is working", async (page) => { ... });
//  The second argument is an ASYNC arrow function that expects
//  a `page` object - exactly like a real Playwright test body.
//  The body is empty here, so calling callMewhenDone() runs it
//  and it does nothing. `page` is never passed by THIS simple
//  function - in real Playwright the runner provides it.
//  Note: the callback is async, but the teacher's test() does
//  not await it - fine for this demo, but a real runner would
//  await the returned promise.
//
//  function garimaStory(item, callMeWhenStoreIsEmpty) {
//      console.log("Store is busy!")
//      console.log("Store is empty!")
//      callMeWhenStoreIsEmpty();
//  }
//  A story: you walk into a shop. It is busy, then empty,
//  then the shop "calls you back" to start shopping.
//  The callback is the LAST thing that runs - like a
//  notification: "you can start now".
//
//  garimaStory("starting shoppping", () => {
//      console.log("lets start shopping....")
//  });
//  The callback is an arrow function; item is passed but
//  never used inside the story (teacher's choice - preserved).
//
//  Expected output:
//    Hi start the Testcase
//    Store is busy!
//    Store is empty!
//    lets start shopping....
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: a real async test body - login check with a page
async function runLoginTest(desc, callback) {
    console.log("RUNNING: " + desc);
    let page = { url: "https://example.com/login" };  // fake page
    await callback(page);   // await the async callback
    console.log("DONE: " + desc);
}
runLoginTest("Verify login page loads", async (page) => {
    console.log("Navigating to " + page.url);
});
// -> RUNNING: Verify login page loads
// -> Navigating to https://example.com/login
// -> DONE: Verify login page loads

// Example 2: simple store callback with a greeting
function storeGreeting(callback) {
    console.log("Welcome to the store!");
    callback();
}
storeGreeting(() => console.log("Hi, I am ready to shop"));
// -> Welcome to the store!
// -> Hi, I am ready to shop

// Example 3: callback that receives the item
function buy(item, done) {
    console.log("Buying " + item + "...");
    done(item);
}
buy("Milk", (item) => console.log(item + " added to cart"));
// -> Buying Milk...
// -> Milk added to cart

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: the async callback with a real page-like object
function playwrightLikeTest(desc, callback) {
    console.log("Test started: " + desc);
    let fakePage = {
        goto: (url) => console.log("  goto " + url),
        fill: (sel, val) => console.log("  fill " + sel + " = " + val),
        click: (sel) => console.log("  click " + sel)
    };
    callback(fakePage);
}
playwrightLikeTest("login flow", async (page) => {
    await page.goto("/login");
    await page.fill("#username", "admin");
    await page.click("#submit");
});
// -> Test started: login flow
// ->   goto /login
// ->   fill #username = admin
// ->   click #submit

// Example 5: use the item parameter passed to the story
function storyWithItem(item, callback) {
    console.log("At the store for: " + item);
    callback(item);
}
storyWithItem("vegetables", (what) => {
    console.log("Now I can buy " + what);
});
// -> At the store for: vegetables
// -> Now I can buy vegetables

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  A mini test framework: run a LIST of async tests, each
//  with its own page, and report pass/fail - the callback
//  pattern behind real runners.
// =============================================================

async function runSuite(tests) {
    for (let t of tests) {
        let fakePage = { url: "about:blank" };
        try {
            await t.callback(fakePage);
            console.log("PASS: " + t.name);
        } catch (err) {
            console.log("FAIL: " + t.name + " -> " + err.message);
        }
    }
}
runSuite([
    {
        name: "homepage loads",
        callback: async (page) => {
            page.url = "https://example.com";
            if (page.url !== "https://example.com") {
                throw new Error("wrong url");
            }
        }
    },
    {
        name: "login fails on empty password",
        callback: async (page) => {
            throw new Error("password field empty");
        }
    }
]);
// -> PASS: homepage loads
// -> FAIL: login fails on empty password -> password field empty

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: not awaiting an async callback.
//     Wrong:  function test(desc, cb){ cb(); }  // async cb ignored
//     Right:  async function test(desc, cb){ await cb(); }
//  MISTAKE 2: expecting `page` to exist when you define your
//     OWN test() - the page must be CREATED and PASSED by the
//     runner, exactly like the fake page in Example 4.
//  MISTAKE 3: passing a callback that throws - the error
//     crashes the runner unless caught (see Section 4).
//  MISTAKE 4: using the item argument but forgetting it is
//     only available INSIDE the callback - not outside.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Name the callback by its MEANING: callMeWhenDone,
//    onSuccess, onError - not just cb.
//  * Await async callbacks inside async functions.
//  * In a runner, wrap callback calls in try/catch to report
//    failures instead of crashing.
//  * The callback decides the order: the function chooses
//    WHEN to invoke it (before/after its own work).
//  * This pattern is exactly how Playwright's test() works
//    under the hood - you are learning the real API shape.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  The fake test() is like a Java method that takes a
//  Consumer or Runnable lambda. An async callback maps to a
//  Future/Callable in Java.
//
//  | Concept            | JavaScript                     | Java                            |
//  |--------------------|--------------------------------|---------------------------------|
//  | Callback param     | function test(d, cb){...}      | void test(String d, Runnable cb)|
//  | Callback w/ value  | cb(page)                       | consumer.accept(page)           |
//  | Async callback     | async (page) => {...}          | CompletableFuture.supplyAsync(..)|
//  | Pass a lambda      | test("x", async (p) => {})     | test("x", p -> {})              |
//  | Error handling     | try/catch inside runner        | try/catch or checked exceptions |
//
//  Similarities: both pass behaviour as an argument; both
//  support lambda/arrow syntax.
//  Differences: JS async callbacks are non-blocking; Java
//  lambdas are synchronous by default. Java uses checked
//  exceptions; JS throws and catches freely.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does test(name, async (page) => {})
//     mean?
//     A: A function named test that takes a description and a
//        callback; the runner calls the callback with a page.
//  Q2 (Beginner): In garimaStory, why does the callback run
//     last?
//     A: Because the function calls callMeWhenStoreIsEmpty()
//        only after its own console.logs.
//  Q3 (Intermediate): What is the difference between
//     callMewhenDone() and callMewhenDone?
//     A: The first CALLS it; the second only passes the
//        function reference.
//  Q4 (Senior SDET): How would you make a real Playwright
//     test from the empty test() above?
//     A: Import { test } from '@playwright/test', write the
//        body (goto, fill, click), and run with npx playwright
//        test - the runner passes a real page.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Write a function runTest(desc, cb) that logs desc,
//       calls cb(), then logs "finished".
//    2. Call it with an arrow function logging "step 1".
//    3. Call it with an async arrow function awaiting a fake
//       page.goto().
//  2 MEDIUM:
//    4. Change garimaStory so the callback receives item.
//    5. Write a checkout(cart, onDone) that logs each item
//       and calls onDone at the end.
//  1 HARD:
//    6. Extend runSuite() to also print how many tests passed
//       and failed at the end.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. test("name", async (page) => {}) - the callback is:
//     a) the string  b) the arrow function  c) both          -> b
//  2. In garimaStory, callMeWhenStoreIsEmpty() runs:
//     a) first  b) last  c) never                            -> b
//  3. An async callback must be: a) awaited  b) ignored
//     c) converted to a string                               -> a
//  4. The `page` argument in a real Playwright test comes from:
//     a) the test body  b) the runner  c) the browser tab    -> b
//  5. callMewhenDone vs callMewhenDone(): a) same thing
//     b) reference vs call  c) both are calls                -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * This file literally pre-teaches Playwright: test() with
//    a description + async callback + page is the real API.
//  * In a framework, callbacks become hooks:
//    beforeAll(async () => ...), afterEach(...), and custom
//    reporters call back into logging.
//  * The runSuite() pattern (Section 4) is a tiny version of
//    how a test runner executes and reports a suite.
//  * Cypress uses the same idea: cy.then(cb), cy.task(cb).
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * Callback = function passed to another function, called
//    back when the work is done.
//  * The function chooses WHEN to invoke the callback.
//  * Async callbacks need await inside an async function.
//  * `page` is provided by the RUNNER, not the test body.
//  * Naming callbacks by meaning (callMeWhenDone) aids
//    readability.
//  * Wrap callbacks in try/catch in runners to report failures.
//  * This is exactly the shape of Playwright's test().
//  * Real use: test runners, hooks, Cypress cy.then, custom
//    frameworks.
// =============================================================
