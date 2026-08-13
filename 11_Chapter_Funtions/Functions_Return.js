/**
 * **THE RETURN KEYWORD**
 *
 * "return" is how a function GIVES you an answer back.
 * Think of a vending machine: you put coins in, press a button,
 * and the machine gives you a snack. The snack is the "return".
 *
 * IMPORTANT: "return" also STOPS the function.
 * Anything written AFTER "return" never runs!
 */

// ------------------------------------------------------------
// EXAMPLE 1: A function that returns a number
// The robot gives you back a number, like a vending machine
// gives you a snack.
// ------------------------------------------------------------

function giveMeFive() {
  return 5;
}

let answer = giveMeFive();
console.log("The answer is", answer);
// Output: The answer is 5

// TEACHING: giveMeFive() does NOT print anything by itself.
// It just HANDS BACK 5. We caught it in a variable called
// "answer", then console.log printed it.
// The function is the vending machine, "answer" is the snack
// you caught in your hand.

// ------------------------------------------------------------
// EXAMPLE 2: return STOPS the function
// Code after "return" is like stairs after a slide -
// nobody ever walks down them, because the slide already
// took you to the bottom!
// ------------------------------------------------------------

function stopEarly() {
  return "I am the snack!";
  console.log("You will NEVER see this."); // dead code
}

console.log(stopEarly());
// Output: I am the snack!

// TEACHING: The console.log inside the function is AFTER return,
// so the robot never reaches it. It is called DEAD CODE -
// code that exists but never runs.

// ------------------------------------------------------------
// EXAMPLE 3: return with input (arguments)
// The robot takes a number in, doubles it, and hands back
// the answer. Coins in, snack out!
// ------------------------------------------------------------

function doubleIt(number) {
  return number * 2;
}

let result = doubleIt(7);
console.log("Double of 7 is", result);
// Output: Double of 7 is 14

// TEACHING: We dropped 7 into the input hole.
// The robot multiplied it by 2 and returned 14.
// The returned value landed in "result".

// ------------------------------------------------------------
// EXAMPLE 4: return inside if/else
// The robot makes a CHOICE before giving you the answer.
// Like a candy machine that checks your coins first.
// ------------------------------------------------------------

function checkAge(age) {
  if (age >= 18) {
    return "You are an adult!";
  } else {
    return "You are a kid.";
  }
}

console.log(checkAge(20));
// Output: You are an adult!

console.log(checkAge(10));
// Output: You are a kid.

// TEACHING: Both branches have a return.
// If age is 20 -> the first return runs, the else is skipped.
// If age is 10 -> the first return does NOT run,
// so the robot moves to the else and returns "You are a kid.".

// ------------------------------------------------------------
// EXAMPLE 5: Early return (the guard trick)
// A "guard" return checks for trouble FIRST and stops early.
// Like a security guard at the door of the vending machine.
// ------------------------------------------------------------

function divide(a, b) {
  if (b === 0) {
    return "Oops! Cannot divide by zero.";
  }
  return a / b;
}

console.log(divide(10, 2));
// Output: 5

console.log(divide(10, 0));
// Output: Oops! Cannot divide by zero.

// TEACHING: When b is 0, the guard return fires and the
// function stops there. We never reach a / b.
// This keeps our robot from crashing!

// ------------------------------------------------------------
// QUICK REMINDER: console.log vs return
// ------------------------------------------------------------
// console.log   -> shows something on the screen (the robot SHOUTS)
// return        -> hands an answer back (the robot GIVES you a snack)
//
// function shout() {
//   console.log("Hi!");   // prints "Hi!" on screen
// }
//
// function hand() {
//   return "Hi!";         // gives "Hi!" back to the caller
// }
//
// let snack = hand();     // snack now holds "Hi!"
// shout();                // prints but gives back NOTHING
//
// Use console.log when you want to SEE something.
// Use return when you want the function to HAND YOU an answer
// that you can save and use later.
// ------------------------------------------------------------

// ============================================================
// COMMON BEGINNER MISTAKES (return)
// ============================================================
// MISTAKE 1: Forgetting `return` entirely.
//   Wrong:  function add(a, b) { a + b; }  // returns undefined!
//   Right:  function add(a, b) { return a + b; }
//
// MISTAKE 2: Putting code AFTER return (dead code).
//   Wrong:  return 5; console.log("never runs");
//   Truth:  return STOPS the function instantly.
//
// MISTAKE 3: Using console.log instead of return, then
//           wondering why the value is undefined.
//   Wrong:  function f() { console.log(5); }
//           let x = f();   // x is undefined (log is not return)
//   Right:  function f() { return 5; }
//
// MISTAKE 4: Returning on only ONE branch of if/else.
//   Wrong:  function f(ok) { if (ok) { return 1; } }
//           f(false);   // returns undefined!
//   Right:  add an else return, or a return at the end.

// ============================================================
// BEST PRACTICES
// ============================================================
// - A function should either RETURN a value or have a side
//   effect (like console.log) — rarely both.
// - Use the EARLY RETURN (guard) pattern to handle errors
//   first:  if (bad) return "error";
// - Name functions by what they RETURN (doubleIt, getStatus).
// - In automation: return values from helpers so tests can
//   assert on them (return page.url(), return response.status).

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What does a function return if there is no return?
// A: undefined.
//
// Q: What does `return` do besides giving back a value?
// A: It stops the function immediately — code after it
//    never runs.
//
// Q: Early return vs nested if — which is better?
// A: Early return ("guard clause") is clearer: handle the
//    failure first, then the happy path has no indentation.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Write a function that returns "pass".
// EASY 2:   Write add(a, b) that returns a + b.
// EASY 3:   Write isEven(n) that returns true/false.
// MEDIUM 4: Write a guard: divide(a, b) returns error message
//           when b === 0.
// MEDIUM 5: Write checkStatus(code) returning "pass"/"fail"
//           for 2xx codes.
// HARD 6:   Write a function that returns the FIRST word of a
//           sentence using a loop and return.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   const title = await page.title();  // return!
// CYPRESS:      cy.get(...).invoke('text') returns a value.
// SELENIUM:     driver.getTitle(), element.getText() return.
// NODE.JS:      every API handler returns a response;
//               utils return computed values.
// AUTOMATION:   helpers return actual vs expected data so
//   assertions can compare: expect(actual).toBe(expected).
// ============================================================
