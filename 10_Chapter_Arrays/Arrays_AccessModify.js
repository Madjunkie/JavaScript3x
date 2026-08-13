// Accessing & Modifying

let statuses = ["pass", "fail", "skip"];

console.log(statuses[0]);
console.log(statuses[2]);


console.log(statuses.at(-1));
console.log(statuses.at(-2));

console.log(statuses.at(-4));

// Modify
statuses[1] = "blocked";
console.log(statuses);

// Length
console.log(statuses.length);

// ============================================================
// COMMON BEGINNER MISTAKES (access & modify)
// ============================================================
// MISTAKE 1: Starting index at 1.
//   Wrong:  statuses[1] is "fail" (the SECOND item), not "pass".
//   Truth:  arrays are zero-indexed: [0] is the first item.
//
// MISTAKE 2: Using negative indexes with bracket [].
//   Wrong:  statuses[-1]  -> undefined (no such index!)
//   Right:  statuses.at(-1)  -> "skip" (last item)
//   Truth:  ONLY .at() understands negative indexes.
//
// MISTAKE 3: Writing past the end creates holes.
//   statuses[10] = "x";  -> array now has empty slots.
//   Truth:  prefer push() to grow arrays.
//
// MISTAKE 4: Confusing length with the last index.
//   statuses.length is 3, but the last index is 2 (length - 1).
//   statuses[statuses.length - 1]  is the last element.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use .at(-1) for the last element (readable, no math).
// - Use .at() for any negative index.
// - Prefer methods (push/pop/shift/unshift/splice) over
//   direct index assignment when adding/removing.
// - Check bounds before accessing: if (i < arr.length).
// - In automation: prefer statuses[0] / .at(-1) patterns
//   when validating first/last test results.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: How do you get the LAST element of an array?
// A: arr.at(-1)   (modern)  or  arr[arr.length - 1]  (classic)
//
// Q: Why does arr[-1] return undefined?
// A: Bracket [] treats -1 as a normal property key, which
//    does not exist. Only .at() maps -1 to the last index.
//
// Q: What is the index of the last item of length N?
// A: N - 1  (zero-indexed).

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Create ["a","b","c"], log index 0 and 2.
// EASY 2:   Log the last item with .at(-1).
// EASY 3:   Change index 1 to "z" and print the array.
// MEDIUM 4: Log the last item WITHOUT .at (use length - 1).
// MEDIUM 5: What happens with arr[-1]? (undefined — explain why)
// HARD 6:   Build a function lastItem(arr) that works for
//           any array using .at(-1).

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   grab the last row of a table: rows.at(-1).
// CYPRESS:      last test result in a list: results.at(-1).
// SELENIUM:     driver.findElements(...).at(-1) — last element.
// NODE.JS:      parsing CSV/JSON lines, stack-like data.
// AUTOMATION:   validating first/last values of any UI list.
// ============================================================