// =============================================================
//  TOPIC: THE PYRAMID OF DOOM (callback hell, browser edition)
//  This is the same nesting problem as 132, but with DOM
//  steps: open browser -> navigate -> click button -> done.
//  Each step receives a callback and calls it when finished.
//  Four steps = four levels of indentation - the "pyramid"
//  shape that gives callback hell its second name.
//  NOTE: this file is written for a BROWSER (it uses
//  document). Running it with plain `node` works for the
//  function definitions, but the final step1() call crashes:
//  ReferenceError: document is not defined.
//  Section 4 shows how to run the same logic in Node.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

function step1(callback) {
    console.log("Open browser");
    callback();
}

function step2(callback) {
    console.log("Navigate to page");
    callback();
}

function step3(callback) {
    console.log("Click button");
    callback();
}

function step4(callback) {
    console.log("Click button");
    callback();
}

step1(function () {
    step2(function () {
        step3(function () {
            step4(function () {
                console.log("Done!");
            });
        });
    });
});

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  function step1(callback) {
//      console.log("Open browser");
//      callback();
//  }
//  Each step does its own job (here: print a message), then
//  calls callback() to hand control to the next step. The
//  callback is the "you can continue now" signal.
//
//  step2, step3, step4 follow the exact same pattern.
//  step4's message is "Click button" - the SAME text as
//  step3. That looks like a copy-paste from the teacher -
//  a real test would say something like "Verify dashboard".
//  The teacher's string is preserved exactly as-is.
//
//  THE PYRAMID:
//  step1(function () {
//      step2(function () {
//          step3(function () {
//              step4(function () {
//                  console.log("Done!");
//              });
//          });
//      });
//  });
//  Each nested function is indented deeper than the previous
//  one. The code forms a triangle: the further right you go,
//  the deeper the nesting. That triangle IS the pyramid of
//  doom.
//
//  These steps are SYNCHRONOUS (no setTimeout here), so the
//  chain runs top to bottom in one go:
//
//  Expected output:
//    Open browser
//    Navigate to page
//    Click button
//    Click button
//    Done!
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: the same pattern with only two steps
function makeTea(callback) {
    console.log("Boil water");
    callback();
}
function pourTea(callback) {
    console.log("Pour the tea");
    callback();
}
makeTea(function () {
    pourTea(function () {
        console.log("Tea is ready!");
    });
});
// -> Boil water
// -> Pour the tea
// -> Tea is ready!

// Example 2: one step that decides to skip the rest
function checkInventory(callback) {
    let inStock = false;                 // pretend we checked
    console.log("Checking stock...");
    if (inStock) {
        callback();                      // continue the chain
    } else {
        console.log("Out of stock - stopping the chain");
    }
}
checkInventory(function () {
    console.log("Proceeding to checkout");
});
// -> Checking stock...
// -> Out of stock - stopping the chain
// (the callback is NEVER called - the chain stops here)

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 3: pass data down the chain (test id + result)
function startTest(testId, callback) {
    console.log("Starting " + testId);
    callback(testId);
}
function runStep(testId, callback) {
    console.log("Running step for " + testId);
    callback(testId + "-DONE");
}
startTest("TC-001", function (id) {
    runStep(id, function (result) {
        console.log("Result: " + result);
    });
});
// -> Starting TC-001
// -> Running step for TC-001
// -> Result: TC-001-DONE

// Example 4: real async steps with setTimeout - the pyramid
// becomes necessary because each step must WAIT
function waitStep(name, ms, callback) {
    setTimeout(function () {
        console.log(name + " finished");
        callback();
    }, ms);
}
waitStep("Login", 300, function () {
    waitStep("Dashboard", 300, function () {
        waitStep("Logout", 300, function () {
            console.log("All async steps done");
        });
    });
});
// -> Login finished
// -> Dashboard finished
// -> Logout finished
// -> All async steps done

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  How to RUN this browser-style file in Node:
//  give the four steps a fake document object, or - cleaner -
//  run the same steps through Promises and async/await.
// =============================================================

// Option A: fake `document` so the original call can run.
// Uncomment to see the original pyramid execute in Node:
//
// global.document = {
//     querySelector: function (selector) {
//         console.log("  document.querySelector('" + selector + "')");
//         return { click: function () { console.log("  element clicked"); } };
//     }
// };
//
// The original step1() call would then find `document` and
// print all five lines instead of crashing.

// Option B (recommended): the same 4 steps, flattened with
// async/await - no pyramid, one level deep.
function pStep(name) {
    return new Promise(function (resolve) {
        console.log(name);
        resolve();
    });
}
async function runFlow() {
    await pStep("Open browser");
    await pStep("Navigate to page");
    await pStep("Click button");
    await pStep("Click button");
    console.log("Done!");
}
runFlow();
// -> Open browser
// -> Navigate to page
// -> Click button
// -> Click button
// -> Done!

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting to call callback() - the pyramid
//     stops silently and "Done!" never prints.
//     Wrong:  function step1(cb) { console.log("x"); }
//     Right:  function step1(cb) { console.log("x"); cb(); }
//  MISTAKE 2: calling callback() before the work finishes
//     (e.g. before the setTimeout) - the next step runs too
//     early. Always call it INSIDE the async completion.
//  MISTAKE 3: calling the next step directly instead of via
//     the callback - it runs immediately, breaking the order.
//     Wrong:  step1(); step2(); step3();   // not a chain
//  MISTAKE 4: thinking step3 and step4 being identical is
//     fine - copy-paste steps hide real missing steps.
//  MISTAKE 5: writing this in Node without document - the
//     browser-only call crashes with ReferenceError.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * If nesting reaches 3+ levels, refactor: name the steps,
//    use Promises, or use async/await.
//  * Call the callback exactly once, and after the work is
//    done - not before.
//  * Every step should have a UNIQUE, meaningful message -
//    copy-paste steps hide missing logic.
//  * Browser DOM + Node: keep DOM code in the browser and use
//    jsdom/Playwright when you need it in tests.
//  * Real E2E frameworks auto-wait - you rarely write step
//    chains by hand at all.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  The pyramid of doom also existed in old Java GUIs and
//  Android callbacks. Modern Java uses CompletableFuture;
//  modern JS uses Promises / async-await - same cure.
//
//  | Concept             | JavaScript             | Java                        |
//  |---------------------|------------------------|-----------------------------|
//  | Step chaining       | nested callbacks       | nested callbacks (old)      |
//  | Flat async chain    | promise.then(...)      | future.thenApply(...)      |
//  | Read as sync code   | async/await            | (no built-in; CompletableFuture) |
//  | Browser event       | element.onclick = fn   | button.addActionListener(e)|
//  | Stop on error       | if (err) return;       | exceptionally / try-catch  |
//
//  Similarities: both languages pass behaviour to a "runner"
//  (browser or framework) and both had to escape nesting.
//  Differences: Java's Swing/Android listeners are usually
//  synchronous callbacks; JS DOM events are asynchronous.
//  Java has no async/await syntax - it uses future chaining.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): Why is this called the pyramid of doom?
//     A: Nested callbacks grow to the right, one level per
//        step - the code looks like a pyramid/triangle.
//  Q2 (Beginner): What does each step's callback mean?
//     A: "My work is done - you can continue the chain now."
//  Q3 (Intermediate): Why does `document` crash in Node?
//     A: document is a BROWSER global. Node has no DOM, so
//        referencing it throws ReferenceError.
//  Q4 (Intermediate): How do you flatten the pyramid?
//     A: Promises and async/await turn nesting into a flat
//        sequence of awaits.
//  Q5 (Senior SDET): When would you actually see this shape
//     in real test code?
//     A: Legacy Node test utilities, old browser automation
//         scripts, and Express middleware chains - being able
//         to read and migrate it is a real maintenance skill.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Add a step5 to the original pyramid that logs
//       "Test passed" and call it after step4.
//    2. Write a 2-step chain (login, logout) in the teacher's
//       style.
//    3. Change Example 2's inStock to true and predict the
//       output.
//  2 MEDIUM:
//    4. Convert Example 4's waitStep chain into a Promise
//       chain (.then).
//    5. Convert the ORIGINAL 4-step pyramid into async/await,
//       keeping the exact same console.log messages.
//  1 HARD:
//    6. Build a tiny runner: runSteps(steps) where steps is an
//       array of functions; each function receives a callback
//       and calls it when done. Run the 4 original steps with
//       it - the pyramid becomes a flat loop.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. The pyramid of doom is: a) deep nested callbacks
//     b) a UI design  c) a sorting algorithm                -> a
//  2. If step2 never calls callback(), "Done!" prints:
//     a) anyway  b) never  c) twice                         -> b
//  3. The original file needs `document` because it was
//     written for: a) Node.js  b) a browser  c) Java        -> b
//  4. async/await makes the chain: a) deeper  b) flat
//     c) synchronous-only                                   -> b
//  5. step3 and step4 print: a) different messages
//     b) the same message ("Click button")  c) nothing      -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * In the browser, every click handler, fetch .then and
//    event listener IS a callback - the pyramid pattern
//    appears in legacy web apps everywhere.
//  * Selenium/WebDriver old-style code used similar chains
//    for sequential steps; modern Playwright auto-waits.
//  * Playwright can run browser code in Node (the page
//    context has a real DOM), so tests exercise the same
//    callbacks the app uses.
//  * Migrating legacy "pyramid" helpers to async/await is a
//    common SDET task - the async/await version in Section 4
//    is the target shape.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * Pyramid of doom = nested callbacks, one level per step.
//  * Each step: do work -> call callback() to continue.
//  * Forgetting callback() silently stops the chain.
//  * Browser steps use `document`; Node has no DOM.
//  * Fix: Promises / async/await flatten the pyramid.
//  * Name steps uniquely - copy-paste hides missing steps.
//  * Real use: legacy web code, old automation scripts,
//    Express-style middleware, event handlers.
// =============================================================
