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
