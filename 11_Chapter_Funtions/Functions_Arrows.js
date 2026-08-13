

// normal
function validateStatusCode(status) {
    if (status >= 200 && status <= 300) {
        console.log("Request is fine!")
    }
}

// Function as Expression
const validateStatusCode_Exp = function (status) {
    if (status >= 200 && status <= 300) {
        console.log("Request is fine!")
    }
}

// Arrow Fn
const validateStatusCode_Arrow = (status) => {
    if (status >= 200 && status <= 300) {
        console.log("Request is fine!");
    }
}

validateStatusCode(200);
validateStatusCode_Exp(200);
validateStatusCode_Arrow(200);

// ============================================================
// EXPLANATION OF THE THREE FUNCTIONS ABOVE
// ============================================================
// They are all the SAME robot, written THREE different ways!
// The robot checks a status number. If the number is
// between 200 and 300, the robot shouts "Request is fine!"
//
// 1. NORMAL function  -> function robotName() { }
//    The classic way. We say the word "function" first.
//
// 2. EXPRESSION       -> const robotName = function() { }
//    The robot is stored inside a variable (a box).
//
// 3. ARROW function   -> const robotName = (status) => { }
//    The shortest way. "=>" looks like an ARROW pointing
//    to the job. We REMOVED the word "function".
//
// All three do EXACTLY the same thing. JavaScript just
// gives us three ways to write it - like writing "Hi",
// "Hello", and "Hey". Same greeting, different words!

// ============================================================
// WHERE DO WE ACTUALLY USE ARROW FUNCTIONS? -> WITH ARRAYS!
// ============================================================
// Imagine a classroom list of kids. We often need to do
// something with EVERY kid on the list:
//   - forEach : visit every kid one by one
//   - map     : give every kid a new thing
//   - filter  : keep only kids who match a rule
//
// Arrow functions are PERFECT here because they are short.
// We can write the whole helper in ONE line!

// ------------------------------------------------------------
// EXAMPLE 1: forEach - visit every kid in the list
// ------------------------------------------------------------
let kids = ["Mia", "Leo", "Zoe"];

kids.forEach((kid) => {
  console.log("Hello " + kid + "!");
});
// Output:
// Hello Mia!
// Hello Leo!
// Hello Zoe!

// TEACHING: forEach means "go to each kid one by one".
// (kid) is the input - the name of the kid we are visiting.
// => means "do this job": print "Hello" + the kid's name.

// ------------------------------------------------------------
// EXAMPLE 2: map - give every kid a new thing (make a new list)
// ------------------------------------------------------------
let scores = [2, 4, 6];

let doubledScores = scores.map((score) => score * 2);

console.log("Doubled scores:", doubledScores);
// Output: Doubled scores: [ 4, 8, 12 ]

// TEACHING: map makes a NEW list with the same number of items.
// Every item gets changed by the job: score * 2.
// The arrow function AUTOMATICALLY returns the new value,
// so we don't even need to write "return"!

// ------------------------------------------------------------
// EXAMPLE 3: filter - keep only kids who match a rule
// ------------------------------------------------------------
let heights = [130, 145, 120, 150];

let tallKids = heights.filter((height) => height >= 140);

console.log("Kids who are 140cm or taller:", tallKids);
// Output: Kids who are 140cm or taller: [ 145, 150 ]

// TEACHING: filter checks EVERY item against a rule.
// The rule here: height >= 140.
// If the rule is true, the kid stays in the new list.
// If the rule is false, the kid is left out.
// Only 145 and 150 were tall enough!

// ------------------------------------------------------------
// WHY IS THE ARROW "=>" EASY TO REMEMBER?
// ------------------------------------------------------------
// kids.forEach((kid) => {
//             ^^^^^^^    ^
//             INPUT    ARROW -> JOB
//
// Read it like a sentence:
// "FOR EACH kid, (arrow points to the job) do this thing."
// The arrow is just a pointer: "for each kid -> say hello!"
// ------------------------------------------------------------

// ============================================================
// COMMON BEGINNER MISTAKES (arrow functions)
// ============================================================
// MISTAKE 1: Forgetting the parentheses with ONE parameter.
//   OK:   kids.forEach(kid => ...)     // one param: parens optional
//   OK:   kids.forEach((kid) => ...)   // parens always safe
//   Use parens when you have 0 or 2+ params:
//   const f = () => 5;  const g = (a, b) => a + b;
//
// MISTAKE 2: Expecting `this` to be the same as a normal function.
//   Arrows do NOT have their own `this` — they use the OUTER one.
//   In automation (Playwright page.evaluate), this matters a lot.
//
// MISTAKE 3: Using { } braces but forgetting `return`.
//   Wrong:  scores.map((s) => { s * 2 })   // returns undefined!
//   Right:  scores.map((s) => { return s * 2; })  // or no braces:
//   Right:  scores.map((s) => s * 2)       // implicit return
//
// MISTAKE 4: Confusing arrow (=>) with the greater/equal (>=).
//   => is the function arrow. >= is "greater than or equal to".

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use arrow functions for short callbacks (forEach/map/filter).
// - Use a normal function when you need `this` (e.g., object
//   methods in classes, event handlers that need the element).
// - One-liner arrows: omit { } and `return` for implicit return.
// - Always use parens when there are 0 or 2+ parameters.
// - Keep callbacks readable: don't nest 5 arrows deep.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: Arrow function vs normal function — main differences?
// A: 1) Arrows have no `this` of their own.
//    2) Arrows cannot be used as constructors (no `new`).
//    3) Arrows have implicit return for one-liners.
//
// Q: What does map((s) => s * 2) return?
// A: A NEW array of the same length, each item doubled.
//
// Q: When should you NOT use an arrow function?
// A: Object/class methods that need their own `this`, or
//    functions that must be called with `new`.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Write an arrow that returns "Hello, " + name.
// EASY 2:   Use forEach to print every item of [1,2,3].
// EASY 3:   Use map to triple [1,2,3] -> [3,6,9].
// MEDIUM 4: Use filter to keep numbers > 10 from [5,15,25].
// MEDIUM 5: Rewrite validateStatusCode_Arrow with an implicit
//           return (remove the { } and `return` where possible).
// HARD 6:   Chain map + filter on an array of test results.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   await page.locator('li').allTextContents().then(
//                 (texts) => texts.map((t) => t.trim()));
// CYPRESS:      cy.wrap([1,2,3]).each((num) => ...)
// SELENIUM:     driver.findElements(...).forEach((el) => ...)
// NODE.JS:      array processing, event listeners (=> keeps
//               the outer `this`), promise .then((res) => ...)
// AUTOMATION:   every map/filter over test data, every
//   .then() callback, every expect().toSatisfy(() => ...)
//   — all use arrow functions.
// ============================================================