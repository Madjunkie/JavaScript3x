/**
 * **FUNCTION EXPRESSION**
 *
 * A function expression is a function that is stored inside a VARIABLE.
 * Think of it like this: you put your robot helper inside a box,
 * and you write the robot's name on the box.
 * To call it, you use the BOX NAME, not the word "function".
 */

// ------------------------------------------------------------
// EXAMPLE 1: Function expression with NO arguments
// The robot inside the box does not need any input.
// ------------------------------------------------------------

let greet = function () {
  console.log("Hi friend! I live inside a box.");
};

greet();
// Output: Hi friend! I live inside a box.

// TEACHING: Look at the left side: let greet = ...
// "greet" is the BOX NAME (the variable).
// The function has no name - it is an ANONYMOUS function.
// We call it using the box name: greet();
// The box has empty brackets ( ) = no input needed.

// ------------------------------------------------------------
// EXAMPLE 2: Function expression WITH arguments
// The robot inside the box takes input and does its job.
// ------------------------------------------------------------

let sayName = function (name) {
  console.log("My name is " + name + ".");
};

sayName("Mia");
// Output: My name is Mia.

// TEACHING: "name" is the input hole on the box.
// We dropped "Mia" into the box when we called sayName("Mia").
// The robot inside grabbed it and printed a sentence.

// ------------------------------------------------------------
// EXAMPLE 3: Function expression that RETURNS an answer
// The robot inside the box gives you something back.
// ------------------------------------------------------------

let doubleIt = function (number) {
  return number * 2;
};

let result = doubleIt(6);
console.log("Double of 6 is", result);
// Output: Double of 6 is 12

// TEACHING: We gave the box the number 6.
// The robot inside doubled it and used "return"
// to hand back 12. We caught it in a box called "result".

// ------------------------------------------------------------
// EXAMPLE 4: Arrow function expression (the cool short way)
// "=>" looks like an arrow. It is a SHORT way to write
// a function expression.
// ------------------------------------------------------------

let add = (a, b) => a + b;

let sum = add(10, 5);
console.log("10 + 5 =", sum);
// Output: 10 + 5 = 15

// TEACHING: (a, b) is the input, => means "do this",
// a + b is the job. The arrow function AUTOMATICALLY
// returns the answer - no need to write "return".

// ------------------------------------------------------------
// QUICK REMINDER: Function vs Function Expression
// ------------------------------------------------------------
// FUNCTION DECLARATION:
function oldWay() {
  console.log("I am declared with the word function.");
}

// FUNCTION EXPRESSION:
let newWay = function () {
  console.log("I am stored inside a variable.");
};

// Both do the same job! The difference:
// - Function declaration: function name() { }
// - Function expression:  let name = function() { }
// In a function expression, the function has NO name of its own.
// The VARIABLE name is how we call it.
// ------------------------------------------------------------

// ============================================================
// COMMON BEGINNER MISTAKES (function expressions)
// ============================================================
// MISTAKE 1: Calling the expression BEFORE it is defined.
//   Wrong:  greet();  let greet = function() {};  // TypeError!
//   Truth:  Function EXPRESSIONS are NOT hoisted (unlike
//           declarations). Define first, then call.
//
// MISTAKE 2: Thinking the function has a name.
//   let greet = function() {};  // the function is anonymous
//   greet.name  -> "greet" (JS infers it from the variable,
//   but the function itself has no declared name).
//
// MISTAKE 3: Using let twice for the same variable.
//   Wrong:  let greet = function(){};  let greet = ...;  // error
//   Right:  let greet = function(){};  greet = ...;      // reuse
//
// MISTAKE 4: Forgetting to call it (missing parentheses).
//   Wrong:  sayName;      // nothing happens
//   Right:  sayName("Mia");

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use function expressions when the function is a value you
//   pass around (callbacks, event handlers).
// - Prefer const for expressions you never reassign.
// - In automation: assign page-action functions to variables
//   and pass them into retry/wait helpers.
// - Declare expressions BEFORE using them (no hoisting).

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: Function declaration vs function expression?
// A: Declaration = function name() {} (hoisted, can call early).
//    Expression  = let name = function() {} (NOT hoisted,
//    must be defined before calling).
//
// Q: What is an anonymous function?
// A: A function with no name of its own, stored in a variable
//    or passed directly as a callback.
//
// Q: Can you name a function expression? Why would you?
// A: Yes: let f = function myName() {};  — the name is only
//    visible inside the function (useful for recursion/debugging).

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Write a function expression that logs "Hi".
// EASY 2:   Write one with a parameter (name) and log it.
// EASY 3:   Write one that returns the length of a word.
// MEDIUM 4: Pass a function expression as a callback to
//           setTimeout(() => ..., 1000).
// MEDIUM 5: Convert the add arrow example into a normal
//           function expression.
// HARD 6:   Build a retry helper: it takes a function
//           expression and calls it up to 3 times.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   page.waitForFunction(() => ...) — expression.
// CYPRESS:      cy.then(() => ...) callbacks.
// SELENIUM:     ExpectedConditions with function expressions.
// NODE.JS:      EventEmitter listeners, Express middleware
//   (app.use(function(req, res, next) {...})).
// AUTOMATION:   test hooks and callbacks everywhere —
//   afterEach(function() { ... }) style patterns.
// ============================================================
