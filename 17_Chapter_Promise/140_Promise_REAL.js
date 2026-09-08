// =============================================================
//  TOPIC: PROMISE CHAINING - running steps in order
//  This file simulates a browser login flow with promises.
//  Each function returns a promise; .then() chains them so
//  Step 2 starts only after Step 1 finishes - exactly how
//  Playwright/Cypress tests run actions one after another.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

function openBrowser(){
    return new Promise(function(resolve){
        // time 15, 10
        resolve("Browser has been opened!");
    })
}

function goToLogin() {
    return new Promise(function (resolve) {
        resolve("Login page loaded");
    });
}

function enterCredentials() {
    return new Promise(function (resolve) {
        resolve("Credentials entered");
    });
}

function clickLogin() {
    return new Promise(function (resolve) {
        resolve("Logged in successfully");
    });
}


openBrowser()
    .then(function (msg) {
        console.log("Step 1", msg);
        return goToLogin();
    }).then(function (msg) {
        console.log("Step 2 :", msg);
        return enterCredentials();
    }).then(function (msg) {
        console.log("Step 3 :", msg);
        return clickLogin();
    }).then(function (msg) {
        console.log("Step 4 :", msg);
    }).catch(function (error) {
        console.log("Error:", error);
    }).finally(function () {
        console.log("Done execution!");
    });

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  Each helper (openBrowser, goToLogin, ...) returns
//  new Promise(function (resolve) { resolve("message"); }).
//  - The executor resolves IMMEDIATELY with a message string.
//    In real code, this is where the network call / browser
//    action would happen.
//  - Note: no reject() here - these steps never fail in this
//    simplified version. The .catch() exists for safety.
//
//  The chain:
//  openBrowser()
//    .then(function (msg) {
//        console.log("Step 1", msg);     // -> Step 1 Browser has been opened!
//        return goToLogin();             // returns a NEW promise
//    })
//  - Returning a promise from .then() makes the chain WAIT for
//    it. The next .then() receives ITS resolved value.
//
//  .then(...) Step 2 -> -> Step 2 : Login page loaded
//  .then(...) Step 3 -> -> Step 3 : Credentials entered
//  .then(...) Step 4 -> -> Step 4 : Logged in successfully
//
//  .catch(...) -> skipped (nothing rejected)
//  .finally(...) -> -> Done execution!
//
//  Expected output (in this exact order):
//    Step 1 Browser has been opened!
//    Step 2 : Login page loaded
//    Step 3 : Credentials entered
//    Step 4 : Logged in successfully
//    Done execution!
//
//  Why in order: each .then() returns a promise, so the next
//  link of the chain is created only after the previous one
//  settles. This turns 4 async steps into a guaranteed
//  sequence - the heart of automation flow control.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: chaining two steps
function makeCoffee() {
    return new Promise(function (resolve) {
        resolve("Coffee brewed");
    });
}
makeCoffee()
    .then(function (msg) {
        console.log("Ex1:", msg);
        return Promise.resolve("Cup filled");
    })
    .then(function (msg) {
        console.log("Ex1:", msg);
    });
// -> Ex1: Coffee brewed
// -> Ex1: Cup filled

// Example 2: passing a value down the chain
Promise.resolve(1)
    .then(function (n) {
        return n + 1;
    })
    .then(function (n) {
        return n + 1;
    })
    .then(function (n) {
        console.log("Ex2: final value =", n);
    });
// -> Ex2: final value = 3

// Example 3: stringing three messages
function stepA() { return Promise.resolve("A done"); }
function stepB() { return Promise.resolve("B done"); }
function stepC() { return Promise.resolve("C done"); }

stepA()
    .then(function (msg) {
        console.log("Ex3:", msg);
        return stepB();
    })
    .then(function (msg) {
        console.log("Ex3:", msg);
        return stepC();
    })
    .then(function (msg) {
        console.log("Ex3:", msg);
    });
// -> Ex3: A done
// -> Ex3: B done
// -> Ex3: C done

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: failure in the middle of a chain - everything
// after is skipped, .catch() takes over
function fillForm() { return Promise.resolve("Form filled"); }
function submit() { return Promise.reject("Validation failed"); }
function verify() { return Promise.resolve("Verified"); }

fillForm()
    .then(function (msg) {
        console.log("Ex4:", msg);
        return submit();
    })
    .then(function (msg) {
        console.log("Ex4:", msg);
        return verify();
    })
    .then(function (msg) {
        console.log("Ex4:", msg);
    })
    .catch(function (err) {
        console.log("Ex4 error:", err);
    });
// -> Ex4: Form filled
// -> Ex4 error: Validation failed
// (verify() never runs)

// Example 5: a configurable multi-step runner - the shape of a
// test step runner
let steps = [
    { name: "Open app", run: function () { return Promise.resolve("opened"); } },
    { name: "Login", run: function () { return Promise.resolve("logged in"); } },
    { name: "Load dashboard", run: function () { return Promise.resolve("loaded"); } }
];

let chain = Promise.resolve();
steps.forEach(function (step) {
    chain = chain.then(function () {
        return step.run().then(function (result) {
            console.log("Ex5:", step.name, "-", result);
        });
    });
});
// -> Ex5: Open app - opened
// -> Ex5: Login - logged in
// -> Ex5: Load dashboard - loaded
// (steps run strictly one after another)

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  A mini test framework: steps that can FAIL, with the
//  failure stopping the flow and cleanup still running.
// =============================================================

function browserStep(name, shouldFail) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (shouldFail) {
                reject("Step failed: " + name);
            } else {
                resolve("Step ok: " + name);
            }
        }, 100);
    });
}

browserStep("navigate", false)
    .then(function (msg) {
        console.log("Adv:", msg);
        return browserStep("click login", false);
    })
    .then(function (msg) {
        console.log("Adv:", msg);
        return browserStep("enter password", true);   // <- fails here
    })
    .then(function (msg) {
        console.log("Adv:", msg);
        return browserStep("submit", false);
    })
    .catch(function (err) {
        console.log("Adv caught:", err);
    })
    .finally(function () {
        console.log("Adv cleanup: browser closed");
    });
// -> Adv: Step ok: navigate
// -> Adv: Step ok: click login
// -> Adv caught: Step failed: enter password
// -> Adv cleanup: browser closed
// (submit never runs - the chain stopped at the failure)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting `return` inside .then() - the next
//     step starts immediately with undefined instead of waiting.
//     Wrong:  .then(function(){ goToLogin(); })   // no return
//     Right:  .then(function(){ return goToLogin(); })
//  MISTAKE 2: calling the function instead of returning it:
//     Wrong:  return goToLogin();  is CORRECT - but
//             .then(function(){ goToLogin(); })  runs it and
//             does NOT wait for it.
//  MISTAKE 3: attaching .catch() in the middle - an error in
//     later steps bypasses it:
//     Wrong:  a().then(b).catch(...).then(c)  // c still runs
//     Right:  a().then(b).then(c).catch(...)  // catch at END
//  MISTAKE 4: thinking steps run in parallel - they run
//     sequentially BECAUSE each .then returns a promise.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * ALWAYS return the promise from .then() to keep the chain
//    sequential.
//  * Put .catch() at the END of the chain.
//  * Put .finally() after .catch() for cleanup.
//  * Keep each step a small function returning a promise.
//  * Use this pattern for flows: login -> action -> assert.
//  * Modern alternative: async/await (chapter 18) reads like
//    synchronous code but works the same way underneath.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  Promise chaining is similar to Java's CompletableFuture
//  thenCompose()/thenApply() chains, or a classic step runner.
//
//  | Concept            | JavaScript                     | Java                          |
//  |--------------------|--------------------------------|-------------------------------|
//  | Sequential steps   | a().then(b).then(c)           | future.thenCompose(...).thenApply(...) |
//  | Step returning step| .then(() => nextStep())       | thenCompose(x -> nextStep())  |
//  | Transform value    | .then(v => v + 1)             | thenApply(v -> v + 1)         |
//  | Failure stop       | .catch(...) at end            | exceptionally(...) / try-catch |
//  | Always run         | .finally(...)                 | finally { }                   |
//
//  Similarities: both compose async steps; both stop on
//  failure; both support cleanup.
//  Differences: Java thenCompose flattens nested futures with
//  types; JS chains are dynamic. Java runs on threads; JS on
//  the event loop. Java checked exceptions must be declared;
//  JS rejections are free-form values.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): How do you make .then() steps run in order?
//     A: Return the next promise from each .then() handler.
//  Q2 (Beginner): What happens if you forget the return?
//     A: The next .then() runs immediately with undefined.
//  Q3 (Intermediate): Where should .catch() go in a chain?
//     A: At the end, so it catches failures from every step.
//  Q4 (Intermediate): What does the .then() handler receive
//     when the previous step returned a promise?
//     A: The resolved value of THAT promise.
//  Q5 (Senior SDET): How is a promise chain like a Playwright
//     test flow?
//     A: Playwright actions are awaited sequentially - each
//        step waits for the previous one, and a failure stops
//        the test - the same control flow as this chain.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Chain two functions that each resolve with a message;
//       log both.
//    2. Chain three .then()s adding 1 each time; log the total.
//    3. Add a .catch() and .finally() to a simple chain.
//  2 MEDIUM:
//    4. Write a chain where step 2 rejects; confirm step 3 is
//       skipped and .catch() runs.
//    5. Build a 4-step order flow (cart -> payment -> confirm ->
//       email) as chained promises.
//  1 HARD:
//    6. Write a runSteps(stepsArray) function that executes an
//       array of promise-returning functions sequentially and
//       stops on the first failure.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. To keep a chain sequential you must: a) return the next
//     promise  b) use console.log  c) call .all()            -> a
//  2. If step 2 rejects, step 3: a) runs anyway  b) is skipped
//     c) runs twice                                           -> b
//  3. .catch() should be placed: a) in the middle  b) at the
//     end  c) never                                           -> b
//  4. The value passed to the next .then() is: a) whatever the
//     previous handler returned  b) always undefined
//     c) the first value                                     -> a
//  5. .finally() runs: a) only on success  b) only on failure
//     c) after the chain settles either way                  -> c
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: the whole test body is a sequential promise
//    chain - page.goto() -> locator.fill() -> click() -> assert.
//  * Cypress: commands are chained (cy.visit().get().click())
//    and each waits for the previous.
//  * API test flows: login -> get token -> call authed
//    endpoint - chained requests.
//  * Test setup: create user -> create project -> assign
//    permissions, each step returning a promise.
//  * Custom step runners: run steps, stop on failure, always
//    clean up - exactly the Advanced example pattern.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * Each step = function returning a promise.
//  * Return the promise from .then() to keep order.
//  * The next .then() receives the previous resolved value.
//  * Failure skips remaining .then()s -> .catch().
//  * Put .catch() at the end, .finally() after it.
//  * Missing return = parallel chaos, not a sequence.
//  * This is the control flow behind Playwright/Cypress.
//  * async/await (chapter 18) is the modern readable version.
// =============================================================
