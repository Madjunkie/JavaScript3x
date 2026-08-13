
let a = 5;
let b = 6;
console.log(a + b); 

// ============================================================
// WHAT THIS CODE DOES (line by line)
// ============================================================
// let a = 5;      -> create a box named "a", put 5 inside.
// let b = 6;      -> create a box named "b", put 6 inside.
// console.log(a + b);  -> add the VALUES (5 + 6), print 11.
//
// EXPECTED OUTPUT: 11  (numbers add — no quotes!)
// If the values were "5" and "6" (strings), it would print
// "56" — quotes matter!

// ============================================================
// COMMON BEGINNER MISTAKES (let)
// ============================================================
// MISTAKE 1: Redeclaring the same let.
//   Wrong:  let a = 5;  let a = 6;   // SyntaxError!
//   Right:  let a = 5;  a = 6;       // reassign, don't redeclare
//
// MISTAKE 2: Using a variable before it is declared.
//   console.log(x);  let x = 1;   // ReferenceError (TDZ)!
//   Truth:  declare first, then use.
//
// MISTAKE 3: Forgetting quotes vs numbers.
//   a = "5"  (text) vs  a = 5  (number) — "5" + 5 = "55"!
//
// MISTAKE 4: Using const when you need to reassign.
//   const a = 5;  a = 6;   // TypeError!

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use let when the value changes; const otherwise.
// - Give variables MEANINGFUL names (score, total, name).
// - Declare at the top of their scope.
// - Keep number types numeric for math.
// - In automation: let for counters, const for selectors.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What does let do?
// A: Declares a block-scoped variable you can reassign.
//
// Q: let vs var?
// A: let is block-scoped (safe); var is function-scoped
//    (leaks out of { } blocks, hoisted as undefined).
//
// Q: What does this print? let a = 5; let b = 6;
//    console.log(a + b);   A: 11 (numbers add).

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   let x = 10; let y = 20; log x + y.      -> 30
// EASY 2:   Reassign a after declaring it.
// EASY 3:   Declare a const and log it.
// MEDIUM 4: Predict: let a = "5"; let b = 6; a + b. -> "56"
// MEDIUM 5: Swap a and b using a temp variable.
// HARD 6:   Build a counter with let that increments.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   let attempts = 0; (retry counters)
// CYPRESS:      let count = 0; (element counts)
// SELENIUM:     variables for drivers, URLs, expected values.
// NODE.JS:      every script declares data with let/const.
// AUTOMATION:   variables are the foundation of every test —
//   selectors, expected values, and results all live in
//   variables declared with let/const.
// ============================================================