// =====================================================
// TOPIC: HOISTING
// =====================================================
// Hoisting = JavaScript's sneaky magic trick where it
// "lifts up" (hoists) declarations to the TOP of their
// scope BEFORE the code actually runs.
//
// 5th-grade version:
// JavaScript reads the whole file FIRST (like a chef
// reading the full recipe before cooking). It places an
// EMPTY box on the counter for every declaration it
// finds. Later, when the code runs, the boxes get
// filled at the lines where the values are written.
//
// IMPORTANT: ONLY the DECLARATION is lifted.
// The VALUE / assignment STAYS where you wrote it.

// -----------------------------------------------------
// 1. Function Declaration Hoisting
// -----------------------------------------------------
// A function DECLARATION is hoisted COMPLETELY.
// You can call it BEFORE it is written in the code!

sayHello();               // ✅ Works!  ->  "Hello, friend!"

function sayHello() {
  console.log("Hello, friend!");
}

// WHY? JavaScript moves the WHOLE function (name + body)
// to the top during its first pass over the file.

// --- Example from my own notes (function hoisting) ---
// Step 1 - Definition of the function
function getUserStatus(){
    // var status_code is hoisted here as undefined
    console.log(status_code);        // undefined
    var status_code = "Active";
    console.log(status_code);        // "Active"
}

// Step 2 - Calling the function
getUserStatus();

// -----------------------------------------------------
// 2. var Hoisting  (the confusing part)
// -----------------------------------------------------
// var declarations are hoisted, but WITHOUT a value.
// Reading the variable early gives: undefined (NO error!)

// --- Example from my own notes (var hoisting) ---
console.log(greeting);   // undefined (box exists, empty)
var greeting = "Hello!";
console.log(greeting);   // "Hello!"

// Behind the scenes:
// var greeting;             <-- hoisted with undefined
// console.log(greeting);   <-- undefined
// greeting = "Hello!";     <-- assignment stays in place
// console.log(greeting);   <-- "Hello!"

console.log(score);       // undefined  (NOT an error!)
var score = 100;

console.log(magic);       // undefined  (box exists, no value yet)
var magic = "abracadabra";
console.log(magic);       // "abracadabra" (now the value is in)

// -----------------------------------------------------
// 3. let and const Hoisting  (the strict part - TDZ)
// -----------------------------------------------------
// let/const ARE hoisted too, BUT they land in a special
// "dead zone" (Temporal Dead Zone = TDZ).
// The box EXISTS but is FORBIDDEN to touch until the
// line with let/const runs.

// console.log(city);      // ❌ ReferenceError: Cannot access
//                         //    'city' before initialization
let city = "Istanbul";

// const behaves the same way.
// console.log(pi);        // ❌ ReferenceError (if uncommented)
const pi = 3.14;

// --- Example from my own notes (let hoisting) ---
// The line below CRASHES the whole program (TDZ), so it
// is commented out. Uncomment it to see the error!
// console.log(username);  // ❌ ReferenceError: Cannot access
//                         //    'username' before initialization
let username = "Dutta";
console.log(username);    // "Dutta"  (works AFTER the let line)

// -----------------------------------------------------
// 4. Arrow Functions & Function Expressions are NOT hoisted
// -----------------------------------------------------
// greetArrow();          // ❌ TypeError: greetArrow is not
//                        //    a function
const greetArrow = () => {
  console.log("Hi from arrow!");
};

// greetExpr();           // ❌ TypeError: undefined is not
//                        //    a function
var greetExpr = function () {
  console.log("Hi from expression!");
};

// Call them AFTER the declaration line:
greetArrow();            // Hi from arrow!
greetExpr();             // Hi from expression!

// -----------------------------------------------------
// 5. var vs let inside a block  (scope)
// -----------------------------------------------------
// My original note said "// let" here, but the code uses
// var - so this section REALLY shows how var behaves.

var a = "Pramod";
// 10,000 lines of code later...
if (true) {
    console.log(a);      // "Pramod"  (SAME variable! var has
                         //            no block scope, no TDZ)
    var a = "temp";      // overwrites the SAME global var
}
console.log(a);          // "temp"  (var leaked out of the block)

// If we use let instead, the block gets its OWN box:
let b = "Pramod";
if (true) {
    let b = "temp";      // a NEW box, only inside the block
    console.log(b);      // "temp"
}
console.log(b);          // "Pramod"  (outer box untouched)

// -----------------------------------------------------
// 6. Temporal Dead Zone (TDZ) - deep dive
// -----------------------------------------------------
// The TDZ is the time between "the box is created"
// (start of the block) and "the let/const line runs".
// Touching the variable during the TDZ = ReferenceError.

// --- Example from my own notes (TDZ) ---
// This block crashes the program, so it is commented out.
// Uncomment it to see the ReferenceError:
// {
//     console.log(a);    // ❌ ReferenceError (a is in TDZ)
//     let a = 10;
// }

// Same block, written correctly (declare BEFORE use):
{
    let a = 10;          // box is now alive
    console.log(a);      // 10 ✅
}

// Memory picture of the TDZ:
// Enter Block
//      ↓
// a is created ✅
// a has NO value yet ❌ (TDZ - do not touch!)
//      ↓
// console.log(a)  ❌ ReferenceError (TDZ)
//      ↓
// let a = 10;
//      ↓
// a = 10 ✅ (box is alive now)

// -----------------------------------------------------
// 7. Two Phases: Creation then Execution
// -----------------------------------------------------
// Phase 1 - CREATION (JS scans the whole file):
//   - function declarations  -> stored completely
//   - var                     -> box created, value = undefined
//   - let / const             -> box created, LOCKED (TDZ)
//
// Phase 2 - EXECUTION (runs line by line):
//   - assignments fill the boxes where they are written
//   - let/const unlock when their line runs

// -----------------------------------------------------
// 8. Hoisting Order: functions BEFORE var
// -----------------------------------------------------
console.log(typeof helper);  // "function"  (function came first)
var helper = "not a function anymore";
console.log(typeof helper);  // "string"   (value replaced it)

function helper() { return "I am the original!"; }

// -----------------------------------------------------
// 9. Intermediate: The Classic Loop Trap (var + setTimeout)
// -----------------------------------------------------
// This is a famous interview question!
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var:", i));
}
// Prints: 3, 3, 3
// WHY? var i is ONE shared box (hoisted). By the time the
// timers run, the loop finished and i = 3. All three
// timers look at the SAME box -> 3, 3, 3.

for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let:", j));
}
// Prints: 0, 1, 2
// WHY? let creates a NEW box for each loop turn. Each
// timer keeps its own copy -> 0, 1, 2.

// -----------------------------------------------------
// SUMMARY (one memory table)
// -----------------------------------------------------
//   Declaration        Hoisted?   Early use result
//   -----------        --------   -----------------
//   function f(){}     ✅ FULLY   ✅ works
//   var x              ✅ partly  undefined (no error)
//   let x              ⚠️ in TDZ  ❌ ReferenceError
//   const x            ⚠️ in TDZ  ❌ ReferenceError
//   arrow / expression ❌ NO      ❌ TypeError

// -----------------------------------------------------
// COMMON BEGINNER MISTAKES
// -----------------------------------------------------
// MISTAKE 1: "undefined is an error"
//   Wrong:  console.log(x); var x = 5;   -> "program broke?"
//   Truth:  It prints undefined and KEEPS RUNNING. The bug
//           hides silently. That is why var is dangerous.

// MISTAKE 2: Reading a let/const too early
//   Wrong:  console.log(a); let a = 1;   -> ReferenceError!
//   Truth:  Declare first, THEN use. Always.

// MISTAKE 3: Expecting var to stay inside { } blocks
//   Wrong:  if (true) { var secret = 42; }
//           console.log(secret);   // 42! It leaked out!
//   Truth:  var ignores blocks. Use let for block safety.

// MISTAKE 4: Calling an arrow function before its line
//   Wrong:  greet(); const greet = () => {};
//   Truth:  TypeError. Define it first.

// -----------------------------------------------------
// INTERVIEW QUESTIONS (practice out loud)
// -----------------------------------------------------
// BEGINNER:
// Q: What is hoisting?
// A: JavaScript lifting declarations to the top of their
//    scope before the code runs. Only the declaration
//    moves, not the value.

// INTERMEDIATE:
// Q: Difference between var, let, const hoisting?
// A: All three hoist the declaration. var starts as
//    undefined (no error). let/const sit in the TDZ and
//    throw ReferenceError if touched early.

// SENIOR SDET:
// Q: Why does a var loop with setTimeout print the same
//    number every time, and how does this affect
//    automation code?
// A: var shares one hoisted box; let gets a fresh box per
//    loop turn. In automation, always use let in loops
//    (e.g., creating many browser pages/tabs) so each
//    iteration keeps its own value.

// -----------------------------------------------------
// PRACTICE EXERCISES
// -----------------------------------------------------
// EASY 1: Predict: console.log(x); var x = 10;        -> ?
// EASY 2: Predict: sayHi(); function sayHi(){ console.log("Hi"); }
// EASY 3: Will this throw?  console.log(n); const n = 5;
// MEDIUM 1: Fix the var + setTimeout loop so it prints
//           0, 1, 2 (answer: change var to let).
// MEDIUM 2: Write the same if-block with var and with let.
//           Which value survives after the block?
// HARD 1: Predict and explain:
//   console.log(typeof f); var f = 1; function f(){}

// -----------------------------------------------------
// MINI QUIZ (answers at the end)
// -----------------------------------------------------
// 1. console.log(x) where: var x = 5; appears AFTER.
//    a) 5  b) undefined  c) ReferenceError  d) NaN      -> b
// 2. console.log(f()); function f(){ return 1; }
//    a) ReferenceError  b) 1  c) undefined  d) TypeError -> b
// 3. console.log(y); let y = 2;
//    a) 2  b) undefined  c) ReferenceError  d) NaN      -> c
// 4. Which is NOT hoisted?
//    a) function declaration  b) var  c) let
//    d) arrow function assigned to const                 -> d
// 5. Touching a let variable during the TDZ gives:
//    a) undefined  b) null  c) ReferenceError  d) 0     -> c

// -----------------------------------------------------
// REAL PROJECT USAGE (SDET / Automation)
// -----------------------------------------------------
// - Playwright / Cypress: test helper functions (login(),
//   gotoPage(), etc.) can be defined at the bottom of the
//   file and still called at the top - function hoisting
//   makes this safe.
// - Node.js: module code often calls a function declared
//   later in the same file.
// - Automation frameworks: page object methods and test
//   hooks (beforeAll/afterEach) rely on declarations.
// - BEST PRACTICE: never RELY on hoisting in real code.
//   Always declare with let/const BEFORE you use it, so
//   bugs fail loudly instead of hiding as undefined.

// -----------------------------------------------------
// REVISION NOTES (one-page summary)
// -----------------------------------------------------
// - Hoisting = declarations lifted to the top of scope.
// - Function declarations hoist FULLY - call anytime.
// - var hoists as undefined - no error, hides bugs.
// - let/const hoist into the TDZ - ReferenceError early.
// - Arrow/function expressions are NOT hoisted - TypeError.
// - Only the declaration moves; values stay in place.
// - var ignores { } blocks; let/const respect them.
// - let in loops = fresh box per turn (0,1,2).
//   var in loops = one shared box (3,3,3).
// - Best practice: declare before use, prefer let/const.
