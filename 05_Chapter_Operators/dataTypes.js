// ======================
// JAVASCRIPT DATA TYPES
// ======================

// PRIMITIVE TYPES (immutable, stored by value)

// NUMBER — integer, float, Infinity, NaN
let int = 42;
let float = 3.14;
let infinity = Infinity;
let notANumber = NaN;
console.log("number:", int, float, infinity, notANumber);
console.log("typeof:", typeof int); // "number"

// STRING — single, double, backtick quotes
let single = 'hello';
let double = "world";
let template = `template ${double}`;
console.log("string:", single, double, template);
console.log("typeof:", typeof single); // "string"

// BOOLEAN — true or false
let isActive = true;
let isDone = false;
console.log("boolean:", isActive, isDone);
console.log("typeof:", typeof isActive); // "boolean"

// UNDEFINED — declared but not assigned
let nothing;
console.log("undefined:", nothing);
console.log("typeof:", typeof nothing); // "undefined"

// NULL — intentional empty value
let empty = null;
console.log("null:", empty);
console.log("typeof:", typeof empty); // "object" (historical JS bug)

// BIGINT — numbers beyond 2^53 - 1
let big = 9007199254740991n;
console.log("bigint:", big);
console.log("typeof:", typeof big); // "bigint"

// SYMBOL — unique, immutable identifier
let sym1 = Symbol("key");
let sym2 = Symbol("key");
console.log("symbol:", sym1, sym2);
console.log("same?", sym1 === sym2); // false — always unique
console.log("typeof:", typeof sym1); // "symbol"

// OBJECT TYPES (mutable, stored by reference)

// OBJECT LITERAL
let person = { name: "Alice", age: 30 };
console.log("object:", person);
console.log("typeof:", typeof person); // "object"

// ARRAY (a kind of object)
let colors = ["red", "green", "blue"];
console.log("array:", colors);
console.log("typeof:", typeof colors); // "object"

// FUNCTION (callable object)
function greet() { return "hi"; }
console.log("function:", greet);
console.log("typeof:", typeof greet); // "function"

// DATE (built-in object)
let now = new Date();
console.log("date:", now);
console.log("typeof:", typeof now); // "object"

// typeof EDGE CASES
console.log("\n--- Edge Cases ---");
console.log("typeof NaN:", typeof NaN);       // "number"
console.log("typeof []:", typeof []);         // "object"
console.log("typeof null:", typeof null);     // "object"
console.log("typeof typeof 42:", typeof typeof 42); // "string"

// ============================================================
// COMMON BEGINNER MISTAKES (data types)
// ============================================================
// MISTAKE 1: typeof null === "object" (historical bug!).
//   null is NOT an object — it is a primitive "nothing".
//   Truth:  this is a 25-year-old spec bug, kept for
//   backwards compatibility. Check null with: value === null.
//
// MISTAKE 2: typeof [] === "object" (arrays are objects).
//   Right:  Array.isArray([])  -> true
//   Truth:  typeof cannot tell arrays from plain objects.
//
// MISTAKE 3: Thinking NaN === NaN.
//   NaN === NaN  -> false! (NaN is not equal to anything)
//   Right:  Number.isNaN(NaN)  -> true
//
// MISTAKE 4: Mixing types.
//   "5" + 3 -> "53" (string); "5" - 3 -> 2 (number).
//   Truth:  + concatenates strings; - forces numbers.
//
// MISTAKE 5: Forgetting 0.1 + 0.2 != 0.3.
//   Floating point: (0.1 + 0.2).toFixed(2) -> "0.30"

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use typeof for primitives; Array.isArray() for arrays;
//   value === null for null.
// - Use Number.isNaN() (not global isNaN) for NaN checks.
// - Keep types consistent: convert with String()/Number().
// - For money, use integers (cents) or toFixed().
// - In automation: API responses come as strings — parse
//   them explicitly before assertions.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: How many primitive types?
// A: 7: number, string, boolean, undefined, null, bigint,
//    symbol. (Objects are the 8th, non-primitive type.)
//
// Q: What is typeof null?  A: "object" (a famous bug).
// Q: How do you check for an array?  A: Array.isArray(x).
// Q: How do you check for NaN?  A: Number.isNaN(x).
// Q: Why is typeof typeof 42 "string"?
//    A: typeof 42 is "number"; typeof "number" is "string".

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   typeof of: 42, "hi", true, undefined, null.
// EASY 2:   Array.isArray([1,2]) vs Array.isArray("ab").
// EASY 3:   Number.isNaN(NaN) vs NaN === NaN.
// MEDIUM 4: typeof null — explain the bug.
// MEDIUM 5: Convert "42" to a number and 42 to a string.
// HARD 6:   Write a function describe(value) that returns
//           "array", "null", or typeof for anything else.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   typeof page responses, parse JSON fields.
// CYPRESS:      validate fixture types before using them.
// SELENIUM:     getText() returns strings — convert for math.
// NODE.JS:      API payload validation, config parsing.
// AUTOMATION:   type checks catch the #1 flaky-test cause:
//   comparing a string "200" to a number 200. Normalize!
// ============================================================
