// ============================================================
// CONCAT  —  merges two or more arrays into a new array (originals unchanged)
// ============================================================

/**
 * concat() does NOT mutate the original arrays.
 * It returns a brand-new array with the elements of all arrays joined together.
 */

// --- Basic example ---

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = arr1.concat(arr2);
console.log("Combined:", combined);           // [1, 2, 3, 4, 5, 6]
console.log("Original arr1 unchanged:", arr1); // [1, 2, 3]

// --- Concatenating more than two arrays ---

let a = ["a", "b"];
let b = ["c", "d"];
let c = ["e", "f"];
let result = a.concat(b, c);
console.log("Three arrays:", result);          // ["a", "b", "c", "d", "e", "f"]

// --- Automation examples ---

// 1) Merge multiple API response pages into one list
let page1 = [
    { id: 1, name: "Task A" },
    { id: 2, name: "Task B" }
];
let page2 = [
    { id: 3, name: "Task C" },
    { id: 4, name: "Task D" }
];
let page3 = [
    { id: 5, name: "Task E" }
];
let allTasks = page1.concat(page2, page3);
console.log("All tasks:", allTasks);

// 2) Build a full test-suite by merging test modules
let smokeTests  = ["TC-SMOKE-01", "TC-SMOKE-02"];
let regTests    = ["TC-REG-01", "TC-REG-02", "TC-REG-03"];
let perfTests   = ["TC-PERF-01"];
let fullSuite = smokeTests.concat(regTests, perfTests);
console.log("Full test suite:", fullSuite);

// 3) Prepend a header row to CSV data
let header   = [["Name", "Score", "Status"]];
let rows     = [
    ["Alice", 88, "Pass"],
    ["Bob",   55, "Fail"],
    ["Carol", 72, "Pass"]
];
let csvOutput = header.concat(rows);
console.log("CSV with header:", csvOutput);

// ============================================================
// COMMON BEGINNER MISTAKES (concat)
// ============================================================
// MISTAKE 1: Thinking concat mutates the original.
//   let a = [1,2];  let b = a.concat([3]);  // a is STILL [1,2]
//   Truth:  concat returns a NEW array; originals are untouched.
//
// MISTAKE 2: Using concat on strings by mistake.
//   "a".concat("b") works, but prefer the + operator or
//   template literals for strings — cleaner.
//
// MISTAKE 3: Passing an array as a single element.
//   Wrong:  [1].concat([2,3])   // fine actually!
//   Truth:  concat FLATTENS one level of arrays, so nested
//   arrays stay nested: [1].concat([[2,3]]) -> [1,[2,3]]
//
// MISTAKE 4: Forgetting to assign the result.
//   Wrong:  arr.concat([4]);   // result is lost!
//   Right:  arr = arr.concat([4]);   // or use push

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use concat (or spread [...a, ...b]) when you need a NEW
//   combined array without mutating the inputs.
// - For appending to a SINGLE array, push is more efficient.
// - In automation: merge paginated API results with concat,
//   then assert on the full list.
// - Remember: concat flattens only ONE level deep.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: Does concat change the original arrays?
// A: No — it returns a brand-new array.
//
// Q: concat vs spread for merging arrays?
// A: Same result: [...a, ...b] is the modern, readable way;
//    concat works in older codebases.
//
// Q: How do you merge 3 arrays?
// A: a.concat(b, c)  or  [...a, ...b, ...c]

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   [1,2].concat([3,4])        -> ?
// EASY 2:   Merge 3 arrays with concat.
// EASY 3:   Merge the same 3 arrays with spread.
// MEDIUM 4: Verify the originals are unchanged after concat.
// MEDIUM 5: Prepend a header array to a rows array.
// HARD 6:   Merge 10 paginated API page arrays into one.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   combine locator results from multiple pages.
// CYPRESS:      merge API fixtures into one dataset.
// SELENIUM:     combine element lists from multiple frames.
// NODE.JS:      pagination: allData = allData.concat(pageData);
// AUTOMATION:   building a full test suite or dataset by
//   concatenating modules/pages/API responses.
// ============================================================
