// =============================================================
//  TOPIC: CALLBACK HELL
//  When async steps depend on each other, you nest callbacks
//  inside callbacks - one level per step. With 4+ steps the
//  code turns into a "pyramid" that is hard to read, hard to
//  debug, and hard to maintain. That shape is CALLBACK HELL.
//  This file shows a REAL QA scenario: an E2E login flow for
//  app.vwo.com, written the callback way.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

// Real QA Scenario: E2E Login Flow app.vwo.com

function openBrowser(callback){
    console.log("opening the browser");
    setTimeout(function () {
        console.log("Step 1 - browser starting...");
        callback();
    }, 500);
}

function goToLoginPage(callback) {
    setTimeout(function () {
        console.log("Step 2: Login page loaded");
        callback();
    }, 500);
}

function enterCredentials(callback) {
    setTimeout(function () {
        console.log("Step 3: Credentials entered");
        callback();
    }, 500);
}

function clickLogin(callback) {
    setTimeout(function () {
        console.log("Step 4: Login button clicked");
        callback();
    }, 500);
}

// // THIS IS CALLBACK HELL 👇
openBrowser(function(){
    goToLoginPage(function(){
        enterCredentials(function(){
            clickLogin(function(){
                console.log("Test is Complete!")
            })
        })
    })
})

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  Each step is a function that takes ONE argument: callback.
//  Inside, it waits 500 ms (simulating real browser work),
//  prints a message, then calls callback() to say
//  "my job is done - continue with the next step".
//
//  openBrowser(callback):
//    logs "opening the browser" immediately, then after 500 ms
//    logs "Step 1 - browser starting..." and calls callback().
//
//  goToLoginPage(callback):
//    after 500 ms logs "Step 2: Login page loaded", then
//    calls callback().
//
//  enterCredentials(callback):
//    after 500 ms logs "Step 3: Credentials entered", then
//    calls callback().
//
//  clickLogin(callback):
//    after 500 ms logs "Step 4: Login button clicked", then
//    calls callback().
//
//  THE CHAIN:
//  openBrowser( ... )  starts.
//  Its callback calls goToLoginPage( ... ).
//  Its callback calls enterCredentials( ... ).
//  Its callback calls clickLogin( ... ).
//  Its callback logs "Test is Complete!".
//
//  Because every step is asynchronous (setTimeout), each one
//  MUST wait for the previous one to finish. The only way to
//  do that with callbacks is NESTING - that is why the code
//  grows to the right, like a pyramid.
//
//  Expected output (about 2 seconds total):
//    opening the browser
//    Step 1 - browser starting...
//    Step 2: Login page loaded
//    Step 3: Credentials entered
//    Step 4: Login button clicked
//    Test is Complete!
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: two-step nesting - the smallest "hell"
function washDish(callback) {
    setTimeout(function () {
        console.log("Dish washed");
        callback();
    }, 300);
}
function dryDish(callback) {
    setTimeout(function () {
        console.log("Dish dried");
        callback();
    }, 300);
}
washDish(function () {
    dryDish(function () {
        console.log("All dishes done!");
    });
});
// -> Dish washed
// -> Dish dried
// -> All dishes done!

// Example 2: three steps - see the pyramid begin
function stepA(callback) {
    setTimeout(() => { console.log("A done"); callback(); }, 200);
}
function stepB(callback) {
    setTimeout(() => { console.log("B done"); callback(); }, 200);
}
function stepC(callback) {
    setTimeout(() => { console.log("C done"); callback(); }, 200);
}
stepA(function () {
    stepB(function () {
        stepC(function () {
            console.log("ABC finished");
        });
    });
});
// -> A done
// -> B done
// -> C done
// -> ABC finished

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 3: pass data through the chain (login -> token -> user)
function fakeLogin(email, callback) {
    setTimeout(function () {
        console.log("Logged in: " + email);
        callback({ token: "tok_123", email: email });
    }, 300);
}
function fetchUser(token, callback) {
    setTimeout(function () {
        console.log("Fetched user for " + token);
        callback({ id: 42, name: "Madhu" });
    }, 300);
}
fakeLogin("madhu@example.com", function (loginResult) {
    fetchUser(loginResult.token, function (user) {
        console.log("Welcome " + user.name + " (id " + user.id + ")");
    });
});
// -> Logged in: madhu@example.com
// -> Fetched user for tok_123
// -> Welcome Madhu (id 42)

// Example 4: error handling makes nesting even deeper
function loadConfig(callback) {
    setTimeout(function () {
        callback(null, { env: "staging" });   // no error
    }, 300);
}
function connectDb(config, callback) {
    setTimeout(function () {
        callback(null, "connected to " + config.env);
    }, 300);
}
loadConfig(function (err, config) {
    if (err) { console.log("Config error: " + err); return; }
    connectDb(config, function (err, dbStatus) {
        if (err) { console.log("DB error: " + err); return; }
        console.log(dbStatus);
    });
});
// -> connected to staging

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  Why callback hell is a real problem: the same E2E flow
//  written with Promises (and then async/await) is flat,
//  readable and has ONE error path instead of five.
// =============================================================

// The same 4 steps, promisified - each returns a Promise
function pOpenBrowser() {
    return new Promise(resolve => {
        setTimeout(() => { console.log("P1 browser ready"); resolve(); }, 300);
    });
}
function pGoToLogin() {
    return new Promise(resolve => {
        setTimeout(() => { console.log("P2 login page loaded"); resolve(); }, 300);
    });
}
function pEnterCredentials() {
    return new Promise(resolve => {
        setTimeout(() => { console.log("P3 credentials entered"); resolve(); }, 300);
    });
}
function pClickLogin() {
    return new Promise(resolve => {
        setTimeout(() => { console.log("P4 clicked login"); resolve(); }, 300);
    });
}

// Promise chain - flat, one level deep
pOpenBrowser()
    .then(pGoToLogin)
    .then(pEnterCredentials)
    .then(pClickLogin)
    .then(() => console.log("Promise flow complete!"))
    .catch(err => console.log("Error: " + err));
// -> P1 browser ready
// -> P2 login page loaded
// -> P3 credentials entered
// -> P4 clicked login
// -> Promise flow complete!

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting to call callback() - the chain stops
//     forever and "Test is Complete!" never prints.
//     Wrong:  setTimeout(() => { console.log("Step 1"); }, 500);
//     Right:  setTimeout(() => { console.log("Step 1"); callback(); }, 500);
//  MISTAKE 2: calling callback() twice - the next step runs
//     twice (double navigation, double login).
//  MISTAKE 3: calling the next step OUTSIDE the setTimeout -
//     it would run before the step finished.
//  MISTAKE 4: adding error handling per level - the nesting
//     explodes (see Example 4). Promises fix this.
//  MISTAKE 5: throwing inside a setTimeout callback - it
//     cannot be caught by try/catch around the setTimeout.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * If nesting goes 3+ levels deep, stop and refactor.
//  * Promises flatten the chain; async/await reads like
//    synchronous code (next chapters).
//  * Name the steps: openBrowser, goToLoginPage - the chain
//    reads like a test case.
//  * Always call the callback exactly ONCE, and always in the
//    async completion path.
//  * In real automation, prefer Playwright/Cypress built-in
//    auto-waiting over manual step chaining.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  Callback hell is the JS version of deeply nested callbacks
//  in Java. Modern Java solves it with CompletableFuture;
//  modern JS solves it with Promises / async-await.
//
//  | Concept             | JavaScript                  | Java                          |
//  |---------------------|-----------------------------|-------------------------------|
//  | Async step          | step(cb) with setTimeout    | CompletableFuture.supplyAsync |
//  | Chain steps         | step().then(...)            | future.thenApply(...)         |
//  | Nesting problem     | callback hell               | callback hell (old style)     |
//  | Flat solution       | Promise / async-await       | CompletableFuture             |
//  | Error path          | .catch() / try-catch await  | exceptionally() / try-catch   |
//
//  Similarities: both languages had the same problem and both
//  introduced a chainable "future/promise" API to fix it.
//  Differences: JS is single-threaded (event loop); Java
//  futures may run on thread pools. JS async/await is built
//  into the language; Java uses CompletableFuture APIs.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is callback hell?
//     A: Deeply nested callbacks that make async code hard to
//        read and maintain - the pyramid shape.
//  Q2 (Beginner): Why must these steps be nested at all?
//     A: Each step is async and depends on the previous one -
//        you can only run the next step inside the previous
//        step's callback.
//  Q3 (Intermediate): Why is nesting bad beyond readability?
//     A: Error handling repeats at every level, variables
//        overlap, debugging is hard, and adding a step means
//        adding another level of indentation.
//  Q4 (Intermediate): What replaces callback hell?
//     A: Promises (.then chains) and async/await - both keep
//        the order but flatten the structure.
//  Q5 (Senior SDET): How would you refactor this E2E login
//     flow in a real framework?
//     A: Use async/await with Playwright's auto-waiting
//        (page.goto, page.fill, page.click) - each step is one
//        line, no nesting, and failures fail the test cleanly.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Add a 5th step (verifyDashboard) to the original chain
//       and call it after clickLogin.
//    2. Write two async steps (makeCoffee, pourCoffee) and
//       chain them with callbacks.
//    3. Predict what happens if a step never calls its
//       callback - then test it.
//  2 MEDIUM:
//    4. Rewrite Example 3 (login -> user) as a Promise chain.
//    5. Add error callbacks (callback(err)) to Example 4's
//       steps and handle them at each level.
//  1 HARD:
//    6. Refactor the ORIGINAL 4-step login flow into an
//       async/await version using helper functions that return
//       Promises - keep the exact same console.log messages.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. Callback hell is caused by: a) too many loops
//     b) deeply nested async callbacks  c) too many variables -> b
//  2. In the original code, "Test is Complete!" prints:
//     a) immediately  b) after all 4 steps finish
//     c) before step 1                                            -> b
//  3. If enterCredentials never calls callback(), what happens?
//     a) clickLogin still runs  b) the chain stops at step 3
//     c) an error is thrown                                       -> b
//  4. Which fixes callback hell? a) more nesting  b) Promises
//     c) longer setTimeout delays                                 -> b
//  5. Each step waits 500 ms. Total time before "Test is
//     Complete!" is about: a) 500 ms  b) 2 seconds  c) 0 ms      -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Real E2E frameworks do NOT chain callbacks like this.
//    Playwright auto-waits and its API returns Promises:
//      await page.goto("https://app.vwo.com");
//      await page.fill("#username", "admin");
//      await page.click("#login");
//  * Cypress queues commands and retries them automatically.
//  * But you WILL still see callback style in: old Node.js
//    code, Express middleware, fs.readFile, and legacy test
//    utilities - being able to READ it is a required skill.
//  * Interviewers ask about callback hell to check whether you
//    understand async evolution: callbacks -> promises ->
//    async/await. That evolution is the next two chapters.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * Callback hell = nested async callbacks, pyramid shape.
//  * Each async step can only continue inside its callback.
//  * 4 steps = 4 levels of nesting - unreadable and fragile.
//  * Symptoms: repeated error handling, hard debugging,
//    difficult to add/remove steps.
//  * Cure: Promises (.then chain) then async/await (flat).
//  * Rule: if nesting goes 3+ deep, refactor.
//  * Real use: understanding legacy code, Express, Node I/O -
//    and the motivation behind Promises and async/await.
// =============================================================
