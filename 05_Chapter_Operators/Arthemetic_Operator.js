// ======================
// ARITHMETIC OPERATORS
// ======================

let a = 20;
let b = 6;

console.log("a =", a, ", b =", b);

// ADDITION
console.log("a + b =", a + b); // 26

// SUBTRACTION
console.log("a - b =", a - b); // 14

// MULTIPLICATION
console.log("a * b =", a * b); // 120

// DIVISION
console.log("a / b =", a / b); // 3.333...

// MODULUS (remainder)
console.log("a % b =", a % b); // 2

// EXPONENTIATION
console.log("a ** b =", a ** b); // 64000000

// INCREMENT (postfix)
let x = 5;
console.log("x++   :", x++);   // 5 (returns original, then increments)
console.log("after  :", x);     // 6

// INCREMENT (prefix)
let y = 5;
console.log("++y   :", ++y);   // 6 (increments first, then returns)

// DECREMENT (postfix)
let m = 5;
console.log("m--   :", m--);   // 5 (returns original, then decrements)
console.log("after  :", m);     // 4

// DECREMENT (prefix)
let n = 5;
console.log("--n   :", --n);   // 4 (decrements first, then returns)

// UNARY NEGATION
let pos = 10;
console.log("-pos  :", -pos);  // -10

// UNARY PLUS (converts to number)
console.log("+'5'  :", +"5");  // 5 (number)
console.log("+true :", +true); // 1


// ============================================================
// COMMON BEGINNER MISTAKES (arithmetic)
// ============================================================
// MISTAKE 1: + glues strings instead of adding.
//   "5" + 3  -> "53" (string!) but "5" - 3 -> 2 (number!)
//   Truth:  + is the ONLY operator that concatenates strings.
//   Right:  Number("5") + 3  -> 8
//
// MISTAKE 2: Division by zero does NOT throw.
//   10 / 0  -> Infinity  (no error!)
//   Truth:  check for 0 first in automation to avoid
//   confusing Infinity results.
//
// MISTAKE 3: Floating-point precision.
//   0.1 + 0.2  -> 0.30000000000000004 (not 0.3!)
//   Right:  round with toFixed(1) or work in cents.
//
// MISTAKE 4: Confusing postfix vs prefix increment.
//   x++ returns OLD value then increments.
//   ++x increments then returns NEW value.
//   (See Increment_Decrement_Operator.js for details.)

// ============================================================
// BEST PRACTICES
// ============================================================
// - Convert strings to numbers BEFORE arithmetic:
//   Number(value), +value, parseInt(value, 10).
// - Use Math.round/toFixed for money/percentages.
// - Prefer ** over Math.pow (modern, cleaner).
// - Avoid x++ inside larger expressions — hard to read.
// - In automation: parse response times/counts to numbers
//   before comparing with SLA thresholds.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is 5 + "5"?
// A: "55" — the + operator concatenates when one side is a string.
//
// Q: What is 5 - "5"?
// A: 2 — - (and * / %) convert strings to numbers automatically.
//
// Q: What is 0.1 + 0.2?
// A: 0.30000000000000004 — floating-point precision issue.
//    Fix with rounding: (0.1 + 0.2).toFixed(1) -> "0.3"

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Add, subtract, multiply, divide 20 and 6.
// EASY 2:   Find the remainder of 17 % 5.       -> 2
// EASY 3:   Compute 3 ** 4.                     -> 81
// MEDIUM 4: Predict: "5" + 5, "5" - 5, 5 * "5".
// MEDIUM 5: Fix 0.1 + 0.2 to show 0.3.
// HARD 6:   Check if a number is even using % 2.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   assert response time <= SLA: expect(ms).toBeLessThan(1000);
// CYPRESS:      calculate test pass % = passed / total * 100.
// SELENIUM:     compute wait times, verify element counts.
// NODE.JS:      price math, pagination (page * size), hashing.
// AUTOMATION:   every percentage, threshold, and delta
//   calculation in test reports uses arithmetic operators.
// ============================================================
