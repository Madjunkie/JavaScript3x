// =====================================================
// TOPIC: var, let, const  (and "char" in JavaScript)
// =====================================================
// A variable is a named box in the computer's memory.
// - let   -> a box you CAN change later
// - const -> a box that is GLUED SHUT (cannot be replaced)
// - var   -> the OLD box (works, but leaks out of { } rooms)
// NOTE: JavaScript has NO char type. A single letter is
// just a string with one character:  "A"

// -----------------------------------------------------
// 1. let  - a changeable box
// -----------------------------------------------------
let name = "Ali";      // make a box named 'name', put "Ali" inside
let age = 25;          // make a box named 'age', put 25 inside

console.log(name);     // Ali
console.log(age);      // 25

name = "Aisha";        // no 'let' again! we are USING the old box
console.log(name);     // Aisha  (the box was changed)

// -----------------------------------------------------
// 2. const - a glued-shut box (cannot be replaced)
// -----------------------------------------------------
const birthYear = 2001;

console.log(birthYear);   // 2001

// birthYear = 1999;      // ❌ ERROR! TypeError:
//                         // Assignment to constant variable.
// (Try uncommenting the line above and run the file.)

// -----------------------------------------------------
// 3. var - the OLD way (do not use in new code)
// -----------------------------------------------------
var oldWay = "I am old";
console.log(oldWay);      // I am old  (it still works, but...)

// PROBLEM 1: var ignores { } rooms (no block scope)
if (true) {
  var leaksOut = "I escaped the room!";
}
console.log(leaksOut);    // I escaped the room!  (should be an error!)

// PROBLEM 2: hoisting - var is lifted to the top as undefined
console.log(funny);       // undefined  (no error, just confusing!)
var funny = "hoisted";

// let/const would throw an error here instead (dead zone):
// console.log(modern);   // ❌ ReferenceError
let modern = "safe";

// -----------------------------------------------------
// 4. const does NOT freeze the stuff INSIDE the box
// -----------------------------------------------------
const fruits = ["apple", "banana"];

fruits.push("mango");     // ✅ allowed: changing what's INSIDE
console.log(fruits);      // [ 'apple', 'banana', 'mango' ]

// fruits = ["kiwi"];     // ❌ ERROR: replacing the whole box

// -----------------------------------------------------
// 5. "char" - single letters in JavaScript
// -----------------------------------------------------
let letter = "A";         // one character = a 1-letter string
console.log(letter);      // A
console.log(letter.length);  // 1   (the string has 1 character)

// ============================================================
// COMMON BEGINNER MISTAKES (var / let / const)
// ============================================================
// MISTAKE 1: Using var in modern code (it leaks out of { }).
//   Wrong:  if (true) { var x = 1; }  console.log(x);  // 1!
//   Right:  if (true) { let x = 1; }  console.log(x);  // error
//
// MISTAKE 2: Reassigning a const.
//   Wrong:  const a = 1;  a = 2;   // TypeError!
//   Truth:  const means "can't REPLACE the box", not "can't
//           change what's inside" (const fruits.push() is OK).
//
// MISTAKE 3: Expecting JS to have a char type like C/Java.
//   Wrong:  char c = 'A';   // not JavaScript!
//   Truth:  JS has NO char — "A" is just a 1-character string.
//
// MISTAKE 4: Redeclaring with let in the same scope.
//   Wrong:  let a = 1;  let a = 2;   // SyntaxError!
//   Right:  let a = 1;  a = 2;       // reassign, don't redeclare

// ============================================================
// BEST PRACTICES
// ============================================================
// - Default to const. Change to let ONLY when you reassign.
// - Never use var in new code (use let/const).
// - Declare variables at the top of their scope.
// - Use meaningful names: testCount, not x.
// - In automation: const for page objects / selectors
//   (they never change), let for counters and loop values.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: let vs const vs var?
// A: let = reassignable, block-scoped. const = non-reassignable,
//    block-scoped. var = reassignable, FUNCTION-scoped (leaks
//    out of blocks), hoisted as undefined.
//
// Q: When do you use const vs let?
// A: const by default; let only when the value must change.
//
// Q: Does JS have a char data type?
// A: No — a single character is a string of length 1.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Declare a const and a let, log both.
// EASY 2:   Reassign the let; try to reassign the const.
// EASY 3:   What does "A".length give?  -> 1
// MEDIUM 4: Show var leaking out of an if-block vs let.
// MEDIUM 5: const arr = [1]; arr.push(2) — allowed? (yes!)
// HARD 6:   Write a loop with let and one with var — compare
//           the final value after the loop.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   const page = await browser.newPage();  // const!
// CYPRESS:      const username = 'admin';  // never changes
// SELENIUM:     final String url = ...;  (Java) — same idea
// NODE.JS:      const fs = require('fs');  // module refs
// AUTOMATION:   selectors, base URLs, expected values are
//   almost always const; counters/timers are let.
// ============================================================
