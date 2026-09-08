// =============================================================
//  TOPIC: SYNCHRONOUS CALLBACKS
//  A synchronous callback runs IMMEDIATELY, inside the function
//  that received it - it does NOT wait for anything.
//  array.forEach(callback) is the classic example:
//  forEach walks through the array ONE element at a time and
//  calls the callback for each element, in order.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

let testResults = ["PASS", "FAIL", "PASS", "SKIP"];

testResults.forEach(function(result, index){
            console.log("Test " + index + " -> " + result)
});

// "All done" prints LAST because forEach is synchronous — it finishes all 4 iterations first, then moves on.

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  let testResults = ["PASS", "FAIL", "PASS", "SKIP"];
//  An array with 4 test results. index 0 to 3.
//
//  testResults.forEach(function (result, index) { ... });
//  forEach is a built-in array method. It takes ONE argument:
//  a callback function. forEach calls that callback once for
//  EVERY element, and it passes TWO values to the callback:
//    - result  -> the current element ("PASS", "FAIL", ...)
//    - index   -> the position of that element (0, 1, 2, 3)
//
//  console.log("Test " + index + " -> " + result)
//  Builds one string per element and prints it.
//
//  WHY IS THIS SYNCHRONOUS?
//  forEach does NOT wait for timers or network. It runs the
//  callback immediately, one after another, in the same run.
//  Everything is finished BEFORE the line after forEach runs.
//  That is exactly why "All done" prints LAST - the loop
//  completes first, then the program moves on.
//
//  Expected output:
//    Test 0 -> PASS
//    Test 1 -> FAIL
//    Test 2 -> PASS
//    Test 3 -> SKIP
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: forEach with an arrow function callback
let browsers = ["Chrome", "Firefox", "Edge"];
browsers.forEach(browser => console.log("Opening " + browser));
// -> Opening Chrome
// -> Opening Firefox
// -> Opening Edge

// Example 2: use the index to number the items
let steps = ["Login", "Add to cart", "Checkout"];
steps.forEach(function (step, i) {
    console.log("Step " + (i + 1) + ": " + step);
});
// -> Step 1: Login
// -> Step 2: Add to cart
// -> Step 3: Checkout

// Example 3: our own synchronous function with a callback
// (not an array method - we write the "call me back" ourselves)
function doChore(chore, callback) {
    console.log("Doing: " + chore);
    callback();                      // called back immediately
}
doChore("Clean the desk", function () {
    console.log("Chore finished!");
});
// -> Doing: Clean the desk
// -> Chore finished!

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: a sync "test runner" that counts results
let counts = { PASS: 0, FAIL: 0, SKIP: 0 };
testResults.forEach(result => {
    counts[result] = (counts[result] || 0) + 1;
});
console.log("Summary -> " + JSON.stringify(counts));
// -> Summary -> {"PASS":2,"FAIL":1,"SKIP":1}

// Example 5: pass data INTO the callback (sync style)
function buildTestName(prefix, callback) {
    let name = prefix + "-TC-001";
    callback(name);                  // data flows to the callback
}
buildTestName("LOGIN", name => console.log("Running " + name));
// -> Running LOGIN-TC-001

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  Compare SYNC vs ASYNC in one place, using the same callback
//  idea. Sync: everything in order. Async: setTimeout hands the
//  callback to the event loop, which runs it AFTER this file's
//  current code finishes.
// =============================================================

console.log("A: sync start");
[1, 2, 3].forEach(n => console.log("A: sync item " + n));
console.log("A: sync end");
// -> A: sync start
// -> A: sync item 1
// -> A: sync item 2
// -> A: sync item 3
// -> A: sync end

setTimeout(() => console.log("B: async callback ran"), 0);
console.log("B: after scheduling the timer");
// -> B: after scheduling the timer
// -> B: async callback ran     (even 0 ms waits until the end)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: passing callback() instead of callback.
//     Wrong:  testResults.forEach(console.log("hi")); // runs NOW
//     Right:  testResults.forEach(() => console.log("hi"));
//  MISTAKE 2: expecting forEach to return a new array.
//     forEach returns undefined. Use map() when you need a
//     transformed array:
//     const upper = testResults.map(r => r.toUpperCase());
//  MISTAKE 3: expecting to `break` or `return` out of forEach.
//     Wrong:  testResults.forEach(r => { if (r === "FAIL") break; });
//     forEach ignores break (SyntaxError). Use a for...of loop
//     when you need to stop early.
//  MISTAKE 4: thinking every callback is asynchronous.
//     forEach's callback runs synchronously; setTimeout's
//     callback runs asynchronously. The function decides.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Use forEach when you only need to VISIT every element.
//  * Use map() when you need a NEW array back.
//  * Use filter() / find() / some() instead of writing a
//    forEach with if inside - the intent is clearer.
//  * Prefer arrow functions for short inline callbacks.
//  * Know whether a callback is sync or async BEFORE writing
//    code that depends on the order.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  forEach(callback) is the same idea as a Java for-each loop
//  or list.forEach(Consumer<T>).
//
//  | Concept              | JavaScript                     | Java                                |
//  |----------------------|--------------------------------|-------------------------------------|
//  | Loop over list       | list.forEach(x => ...)         | list.forEach(x -> ...)              |
//  | Index available?     | forEach((v, i) => ...)         | No (use IntStream / classic for)    |
//  | Manual loop          | for (let x of arr)             | for (String x : list)               |
//  | Break early          | Not in forEach; use for...of   | break works in for-each             |
//  | Get new list         | arr.map(x => ...)              | list.stream().map(...).toList()     |
//
//  Similarities: both support lambda/arrow callbacks for
//  iteration; both languages have for-each loops.
//  Differences: JS forEach gives you the index as the 2nd
//  argument; Java forEach on a List does not (use a counter).
//  JS forEach cannot break; Java for-each can.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is a synchronous callback?
//     A: A function passed to another function that is called
//        back immediately, in the same run, before the next
//        line executes - like forEach.
//  Q2 (Beginner): What arguments does the forEach callback get?
//     A: (currentElement, index, wholeArray) - you usually use
//        the first two.
//  Q3 (Intermediate): Why does "All done" print AFTER all four
//     test results?
//     A: forEach is synchronous - it finishes every iteration
//        before control moves to the next statement.
//  Q4 (Intermediate): Can you break out of forEach?
//     A: No. Use a for...of loop, or some()/find() when you
//        need early exit.
//  Q5 (Senior SDET): How do you decide between forEach, map,
//     and a for...of loop in test automation?
//     A: forEach for side effects (logging steps), map for
//        transforming test data into a new array, for...of
//        when order + early exit matter (e.g. retry logic).
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Use forEach to print every element of
//       ["alpha", "beta", "gamma"].
//    2. Use forEach to print "Index i = value" for a 3-element
//       array.
//    3. Write a function runSync(callback) that logs "start",
//       calls callback(), then logs "end".
//  2 MEDIUM:
//    4. Count how many "FAIL" entries exist in testResults
//       using forEach, then print the total.
//    5. Build a new array with every result lowercased using
//       map(), and print it.
//  1 HARD:
//    6. Write a sync pipeline: a function processAll(items,
//       onEach, onDone) that calls onEach(item) for every item
//       and onDone() only after ALL items are done - prove the
//       order by logging start/end around it.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. forEach's callback runs: a) synchronously, in order
//     b) asynchronously  c) only on FAIL                     -> a
//  2. The second argument of the forEach callback is:
//     a) the array  b) the index  c) the previous value      -> b
//  3. forEach returns: a) a new array  b) undefined
//     c) the first match                                     -> b
//  4. "All done" after the loop prints: a) before the loop
//     b) after all iterations  c) never                      -> b
//  5. Which loop lets you break early? a) forEach  b) for...of
//     c) neither                                             -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Logging every step of a test: steps.forEach(s => log(s)).
//  * Data-driven tests: iterate over test data arrays with
//    forEach and run the same assertion for each row.
//  * Playwright: forEach is used to build locators from lists
//    of selectors, or to assert every element of a collection:
//    const rows = page.locator("table tr"); forEach over them.
//  * Cypress: cy.each() is the Cypress version of forEach -
//    it visits every matched element and runs a callback.
//  * Node.js: many sync utilities (fs.readdirSync, ...) and
//    array processing in test utilities rely on sync callbacks.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * Sync callback = called back immediately, in order.
//  * forEach(callback) visits every element; callback gets
//    (element, index, array).
//  * forEach returns undefined and cannot break.
//  * Use map to transform, filter to select, for...of to
//    break early.
//  * Sync callbacks finish before the next line of code.
//  * Compare with setTimeout: async callback runs later.
//  * Real use: logging test steps, data-driven loops,
//    Playwright collections, Cypress cy.each().
// =============================================================
