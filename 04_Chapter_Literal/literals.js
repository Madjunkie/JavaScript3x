

 
let name = "madhu" //this is a string literal assigned to variable name
let height = 5.9 // floating-point literal - this is a numeric value with a decimal point (there is no concept of double in JS)
let isStudent = true // boolean literal
let hobbies = ["reading", "swimming"] // array literal
let person = { name: "John", age: 23 } // object literal
let nullValue = null // null literal - represents the intentional absence of any object value

console.log(typeof name);
console.log(typeof height);
console.log(typeof isStudent);
console.log(typeof person);
console.log(typeof nullValue);

// ============================================================
// WHAT THIS FILE TEACHES (literals)
// ============================================================
// A LITERAL is a VALUE written directly in code:
//   "madhu"        -> string literal
//   5.9            -> number literal (float)
//   true           -> boolean literal
//   [...]          -> array literal
//   {...}          -> object literal
//   null           -> null literal
//
// EXPECTED OUTPUT:
//   string, number, boolean, object, object
// (typeof null -> "object" — the famous JS quirk!)

// ============================================================
// COMMON BEGINNER MISTAKES (literals)
// ============================================================
// MISTAKE 1: typeof null === "object" (historical bug).
//   null is NOT an object — it means "nothing".
//   Truth:  check with value === null, not typeof.
//
// MISTAKE 2: Mixing up string vs number literals.
//   "5"  (string) vs  5  (number) — "5" + 5 = "55"!
//
// MISTAKE 3: Forgetting quotes makes strings undefined.
//   let name = madhu;   // ReferenceError (no quotes!)
//
// MISTAKE 4: Expecting a double/float type.
//   5.9 is just "number" in JS — no float/double/double
//   precision distinction like Java.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Write literals directly — that is what they are for.
// - Use template literals for dynamic strings.
// - Prefer const for literals that never change.
// - Remember: every value in JS is written as a literal,
//   a variable, or a function result.
// - In automation: expected values are literals:
//   const expectedTitle = "Login Page";

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is a literal?
// A: A value written directly in the source code
//    ("madhu", 5.9, true, [], {}).
//
// Q: How many literal types exist?
// A: string, number, boolean, bigint, null, array, object,
//    regex, template — any direct value.
//
// Q: typeof null?  A: "object" (a famous JS bug — null is
//    actually a primitive).

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Write string, number, boolean literals.
// EASY 2:   Write an array literal and an object literal.
// EASY 3:   typeof each of your literals.
// MEDIUM 4: Explain why typeof null is "object".
// MEDIUM 5: Write a template literal using a variable.
// HARD 6:   Write a literal for each primitive type
//           (string, number, boolean, null, undefined, bigint,
//           symbol).

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   expected literals: const title = "Login";
// CYPRESS:      fixture data as object/array literals.
// SELENIUM:     expected strings/numbers in assertions.
// NODE.JS:      config objects, constants, default values.
// AUTOMATION:   every expected value in a test is a
//   literal compared against actual data.
// ============================================================






