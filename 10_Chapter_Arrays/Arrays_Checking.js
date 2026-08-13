// Checking Arrays

// Check if something IS an array

let result = Array.isArray([1, 2, 3]);
let result1 = Array.isArray("a");
console.log(result);
console.log(result1);

// ============================================================
// COMMON BEGINNER MISTAKES (checking arrays)
// ============================================================
// MISTAKE 1: Using typeof to check for an array.
//   Wrong:  typeof [1,2,3]  -> "object"  (not "array"!)
//   Truth:  typeof cannot tell arrays from objects.
//   Right:  Array.isArray([1,2,3])  -> true
//
// MISTAKE 2: Forgetting that strings are NOT arrays.
//   Array.isArray("abc")  -> false  (it is a string)
//   Truth:  strings look similar but have different methods.
//
// MISTAKE 3: Thinking array-like objects are arrays.
//   arguments, NodeList, and querySelectorAll results are
//   array-LIKE but NOT arrays. Convert when needed:
//   Array.from(nodeList)  or  [...nodeList]

// ============================================================
// BEST PRACTICES
// ============================================================
// - ALWAYS use Array.isArray() to check for arrays.
// - Convert array-like objects (NodeList, arguments) with
//   Array.from() before using array methods.
// - In automation: validate API response bodies are arrays
//   before .map()/.filter() over them.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: How do you check if a value is an array?
// A: Array.isArray(value)  -> true/false
//
// Q: Why doesn't typeof work for arrays?
// A: typeof [] returns "object" — arrays are a special
//    kind of object, and typeof can't distinguish them.
//
// Q: Is a string an array?  A: No — Array.isArray("x") is false.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Array.isArray([1,2,3])        -> ?
// EASY 2:   Array.isArray("hello")        -> ?
// EASY 3:   Array.isArray({})             -> ?
// MEDIUM 4: typeof [1,2,3] vs Array.isArray([1,2,3])
// MEDIUM 5: Convert "hello" to an array with Array.from().
// HARD 6:   Write a safe helper safeLength(value) that
//           returns the length of an array or 0.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   check page.$$() (array-like) before mapping.
// CYPRESS:      validate cy.wrap() results are arrays.
// SELENIUM:     convert WebElement lists to real arrays.
// NODE.JS:      validate API responses: if (!Array.isArray(data)) ...
// AUTOMATION:   guard every parser: if the response is not
//   an array, fail fast with a clear message.
// ============================================================