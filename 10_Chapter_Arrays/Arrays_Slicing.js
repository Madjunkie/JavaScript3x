// Slice & Combining

let arr = [1, 2, 3, 4, 5];
// slice(start, end) — returns new array, does NOT mutate actual -> ( start, end-1) . index = 0
//Don't give the end, it will automatically take from start to end.



let arr1 = [1, 2, 3, 4, 5];

// slice(start, end)
// ✔ Returns a NEW array.
// ✔ Does NOT modify (mutate) the original array.
// ✔ start index is included.
// ✔ end index is excluded.
// ✔ Array indexing starts from 0.
// ✔ If 'end' is omitted, it returns elements from 'start' to the end of the array.

console.log(arr1.slice(1, 3)); // [2, 3]
console.log(arr1);

// ============================================================
// COMMON BEGINNER MISTAKES (slice)
// ============================================================
// MISTAKE 1: Confusing slice with splice.
//   slice(start, end)  -> COPIES a part (does NOT mutate)
//   splice(start, n)   -> REMOVES n items (MUTATES!)
//   One letter difference, totally different behavior!
//
// MISTAKE 2: Forgetting that end is EXCLUSIVE.
//   Wrong:  [1,2,3,4,5].slice(1, 4) expecting [1,2,3,4]
//   Truth:  slice(1, 4) -> [2,3,4]  (stops BEFORE index 4)
//
// MISTAKE 3: Expecting slice to change the original.
//   arr.slice(1, 3) does NOT touch arr — it returns a copy.
//   Right:  let part = arr.slice(1, 3);
//
// MISTAKE 4: Using slice() with no args to copy — that's fine
//   ([...arr] is the modern equivalent), but forgetting the
//   copy is still SHALLOW for nested objects.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use slice() when you want a copy of part (or all) of an
//   array without mutation.
// - slice() with no arguments = quick shallow copy:
//   let copy = arr.slice();
// - Remember end is exclusive: slice(start, end) takes
//   items start..end-1.
// - In automation: snapshot a UI list with slice() before
//   mutating it in a test.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What does [1,2,3,4,5].slice(1, 3) return?
// A: [2, 3]  (start included, end excluded)
//
// Q: slice vs splice?
// A: slice COPIES (no mutation). splice REMOVES/REPLACES
//    (mutates).
//
// Q: How do you copy an array quickly?
// A: arr.slice()  or  [...arr]

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   [1,2,3,4].slice(1, 3)          -> ?
// EASY 2:   [1,2,3,4].slice(2)             -> ?  (from 2 to end)
// EASY 3:   [1,2,3,4].slice()              -> ?  (a copy)
// MEDIUM 4: slice(-2) to get the last 2 items.
// MEDIUM 5: Prove the original array is unchanged after slice.
// HARD 6:   Take the first 3 of 100 items WITHOUT slice
//           (loop) — then with slice — compare.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   table rows: rows.slice(0, 5) for the first 5.
// CYPRESS:      cy.wrap(data.slice(0, 2)) — first 2 items.
// SELENIUM:     take a snapshot of collected texts before
//               actions mutate the page.
// NODE.JS:      pagination: slice the page from the full list.
// AUTOMATION:   slicing test data into smaller batches,
//   and copying arrays before modifying them.
// ============================================================