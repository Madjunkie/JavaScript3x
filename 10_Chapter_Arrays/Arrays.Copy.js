// Shallow Copy
// Original array will not change if you change the copy. 

let original = [1, 2, 3];
let copy1 = [...original]; // spread
// console.log(original);
// console.log(copy1);

let copy2 = original.slice();
// console.log(copy2);

let copy3 = Array.from(original);
//  console.log(copy3);

let copy4 = original.concat();
// console.log(copy4);

console.log(" ---- ");
copy1.push(99);
console.log(original);
console.log(copy1);

// Deep cOPY
let deep_copy_array = original;
// Deep copy

deep_copy_array.push(91);
console.log(original);
console.log(deep_copy_array);

// ============================================================
// COMMON BEGINNER MISTAKES (copying arrays)
// ============================================================
// MISTAKE 1: Thinking `let b = a;` is a copy — IT IS NOT.
//   let a = [1,2,3];  let b = a;  b.push(99);
//   -> a is ALSO [1,2,3,99]  (same box, two names!)
//   Truth:  b and a point to the SAME array (a reference).
//   Right:  use [...a], a.slice(), Array.from(a), or a.concat().
//
// MISTAKE 2: Calling a shallow copy a "deep copy".
//   [...a] copies the OUTER array only. If the array contains
//   objects/nested arrays, they are SHARED.
//   let a = [{x:1}];  let b = [...a];  b[0].x = 99;  -> a[0].x is 99!
//   Truth:  for a REAL deep copy use:
//     let deep = structuredClone(a);   // modern
//     let deep2 = JSON.parse(JSON.stringify(a));  // classic
//
// MISTAKE 3: Forgetting that push/splice/sort MUTATE the original.
//   If you need the original later, copy FIRST, then change.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Copy before mutating when you need the original.
// - Prefer [...arr] for simple shallow copies (cleanest).
// - Use structuredClone() for deep copies in modern JS.
// - Watch for shared references in nested structures.
// - In automation: always copy test data before modifying it,
//   so one test can never corrupt another test's data.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: How do you copy an array in JavaScript?
// A: let copy = [...original];  (shallow copy)
//
// Q: What is the difference between shallow and deep copy?
// A: Shallow copies the outer array (inner objects still shared).
//    Deep copies EVERYTHING (inner objects too).
//
// Q: Does `let b = a` copy the array?
// A: No — it copies the REFERENCE. Both names point to the
//    same array in memory.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Copy [1,2,3] with spread, push 4 to the copy,
//           verify the original is unchanged.
// EASY 2:   Copy with slice() and verify the same.
// EASY 3:   Copy with Array.from() and verify the same.
// MEDIUM 4: Show why let b = a is NOT a copy (mutate and print both).
// MEDIUM 5: Copy [{n:1},{n:2}] shallowly, change a nested value,
//           observe BOTH arrays changed.
// HARD 6:   Use structuredClone() to deep-copy the same array
//           and prove the nested change does NOT leak.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   copy expected-data arrays before comparing.
// CYPRESS:      fixture arrays are copied before mutation.
// SELENIUM:     lists of elements are snapshotted before clicks.
// NODE.JS:      config arrays cloned so modules can't mutate them.
// AUTOMATION:   every "expected vs actual" comparison uses a
//   fresh copy of the expected data to keep tests isolated.
// ============================================================

