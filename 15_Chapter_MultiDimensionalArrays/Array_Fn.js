// =============================================================
//  TOPIC: ARRAY FUNCTIONS ON 2D ARRAYS
//  (map, reduce, includes + nested loops)
//  A 2D array is a table. This file shows how array methods
//  make working with tables easy:
//    map     -> transform every row (or every cell)
//    reduce  -> collapse a row into ONE value (sum, count...)
//    includes-> search for text inside a row
//  Instead of always writing nested loops, we can let map and
//  reduce do the heavy lifting.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

let scores = [
    [85, 90, 78],   // student 0 , 253
    [60, 45, 70],   // student 1,  175
    [95, 88, 92]    // student 2, 275
];

let rowSums = scores.map(row => row.reduce((a,b) => a+b));
console.log(rowSums);

let suiteResults = [
    ["login-pass", "register-pass", "logout-pass"],  // Auth suite
    ["search-pass", "filter-fail", "sort-pass"],  // Search suite
    ["checkout-fail", "payment-fail", "confirm-pass"]   // Payment suite
];

for (let i = 0; i < suiteResults.length; i++) {
    for (let j = 0; j < suiteResults[i].length; j++) {
        if (suiteResults[i][j].includes("fail")) {
            console.log(suiteResults[i][j]);
        }
    }
}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  scores = 3 rows, one row per student, 3 marks per student.
//  The comments already show each row's sum:
//    student 0: 85 + 90 + 78 = 253
//    student 1: 60 + 45 + 70 = 175
//    student 2: 95 + 88 + 92 = 275
//
//  scores.map(row => row.reduce((a, b) => a + b))
//    OUTER part (map):  visits each row, one at a time.
//                       map ALWAYS returns a NEW array of the
//                       same length as the original.
//    INNER part (reduce): squashes one row into a single number.
//      reduce((a, b) => a + b) starts a = first element (85),
//      then adds every next element: 85+90=175, 175+78=253.
//    Net result: [253, 175, 275]  -> one total per student.
//
//  suiteResults = 3 rows, one row per test SUITE, each cell is
//  one test case with its status ("login-pass", "filter-fail"...).
//
//  The nested for loop scans every cell; includes("fail")
//  checks whether the cell's text contains the word "fail".
//  Only failing tests get printed:
//    filter-fail     (search suite)
//    checkout-fail   (payment suite)
//    payment-fail    (payment suite)
//  Why not "login-pass"? Because "pass" != "fail" - includes
//  searches for the exact text "fail" inside each string.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: highest mark of each student (map + Math.max)
let rowMaxes = scores.map(row => Math.max(...row));
console.log(rowMaxes);
// -> [ 90, 70, 95 ]   (one max per row)

// Example 2: total of ALL marks (nested reduce)
let grandTotal = scores.reduce(
    (sum, row) => sum + row.reduce((a, b) => a + b, 0),
    0
);
console.log(grandTotal);
// -> 703   (253 + 175 + 275)

// Example 3: count every "pass" across all suites
let passCount = suiteResults
    .flat()                              // 1D: every test case
    .filter(item => item.includes("pass"))
    .length;
console.log(passCount);
// -> 6  (login, register, logout, search, sort, confirm)

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: which suites are 100% green? (map + every)
let allGreen = suiteResults.map(row => row.every(r => r.includes("pass")));
console.log(allGreen);
// -> [ true, false, false ]  (only the Auth suite is all-pass)

// Example 5: which suites contain at least one failure? (some)
let hasFailure = suiteResults.map(row => row.some(r => r.includes("fail")));
console.log(hasFailure);
// -> [ false, true, true ]

// Example 6: collect failing tests with a loop + includes
let failures = [];
for (let row of suiteResults) {
    for (let cell of row) {
        if (cell.includes("fail")) {
            failures.push(cell);
        }
    }
}
console.log(failures);
// -> [ 'filter-fail', 'checkout-fail', 'payment-fail' ]

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  Flatten the whole table, then filter - one line, no loops.
// =============================================================

let failingTests = suiteResults.flat().filter(cell => cell.includes("fail"));
console.log(failingTests);
// -> [ 'filter-fail', 'checkout-fail', 'payment-fail' ]

// Count failures per suite with map + reduce (report-ready)
let failCounts = suiteResults.map(
    row => row.reduce((count, cell) => cell.includes("fail") ? count + 1 : count, 0)
);
console.log(failCounts);
// -> [ 0, 1, 2 ]   (auth, search, payment)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: reduce on an EMPTY array without an initial value
//     throws TypeError. Always pass a starting value: reduce(fn, 0).
//  MISTAKE 2: map returns a NEW array - forgetting to store it
//     does nothing. scores.map(...) alone is a silent no-op.
//  MISTAKE 3: forEach vs map - forEach returns undefined.
//     Use map when you want a transformed array back.
//  MISTAKE 4: includes("fail") is a SUBSTRING search - it would
//     also match "failed-test". If you need an exact match, use
//     === instead of includes.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * map  = one value OUT per row -> perfect for row summaries.
//  * reduce = collapse a row to a number (sum, count, max).
//  * Always give reduce an initial value (0 for sums/counts).
//  * includes for "text contains"; === for "exactly equal".
//  * Nested loops are fine; flat().filter() is cleaner when you
//    only need matching cells, not their row/column position.
//  * Keep rows the same shape (same meaning per column) so
//    map/reduce stay predictable.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  map / reduce / includes are the JavaScript cousins of
//  Java Streams.
//
//  | Action                  | JavaScript                     | Java (Streams)                         |
//  |-------------------------|--------------------------------|----------------------------------------|
//  | Sum each row            | scores.map(r => r.reduce(...)) | Arrays.stream(scores).mapToInt(r -> Arrays.stream(r).sum()).toArray() |
//  | Grand total             | scores.reduce((s, r) => ...)   | Arrays.stream(scores).flatMapToInt(Arrays::stream).sum() |
//  | Text contains "fail"    | cell.includes("fail")          | cell.contains("fail")                  |
//  | Filter failing tests    | arr.filter(c => c.includes(..))| arr.stream().filter(c -> c.contains("fail")).toList() |
//  | All rows pass?          | rows.every(...)                | rows.stream().allMatch(...)            |
//  | Any row fails?          | rows.some(...)                 | rows.stream().anyMatch(...)            |
//
//  Similarities: same mental model - transform, filter, and
//  aggregate collections; every()/some() == allMatch()/anyMatch().
//  Differences: JS methods work directly on arrays; Java needs
//  .stream() first and a collector (.toList(), .toArray()).
// =============================================================

// =============================================================
//  SECTION 8 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test result summary: map + reduce turns suite results into
//    pass/fail counts - exactly what reports need.
//  * Finding failures: flat().filter(cell => cell.includes("fail"))
//    is the one-liner behind "collect all failed tests".
//  * Playwright/Cypress: scrape a table into a 2D array, then
//    use these methods to locate broken rows instead of loops.
//  * API automation: response tables (arrays of objects/arrays)
//    are usually filtered and aggregated the same way.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does map return?
//     A: A NEW array of the same length, each element the
//        result of the callback.
//  Q2 (Beginner): What does reduce((a, b) => a + b) do to a row?
//     A: Adds all elements together, returning one number.
//  Q3 (Intermediate): Why pass 0 as reduce's second argument?
//     A: It is the starting accumulator - required for empty
//        arrays and safer for sums/counts.
//  Q4 (Intermediate): includes("fail") vs === "fail"?
//     A: includes is a substring check ("failed" matches);
//        === requires the whole string to be exactly "fail".
//  Q5 (Senior SDET): Summarize 3 suites into pass/fail counts.
//     A: suiteResults.map(row => row.filter(c => c.includes("fail")).length)
//        gives [0, 1, 2] - a per-suite failure count, ready
//        for reporting or assertions.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Use map + Math.min to find each student's lowest mark.
//    2. Count ALL cells in suiteResults with flat().length.
//    3. Print only cells that include "pass" (loop or flat+filter).
//  2 MEDIUM:
//    4. Compute each suite's failure count with map + reduce.
//    5. Find the student (row index) with the highest total.
//  1 HARD:
//    6. Write a function suiteReport(results) that returns
//       [suiteName, passCount, failCount] per row, where the
//       suite name is derived from the row's first cell.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. scores.map(fn) returns: a) new array b) original array
//     c) number                                             -> a
//  2. row.reduce((a,b)=>a+b) with no second arg starts a at:
//     a) 0  b) first element  c) last element               -> b
//  3. "filter-fail".includes("fail") is: a) true b) false
//     c) error                                              -> a
//  4. Every row all-pass is checked by: a) row.every(...)
//     b) row.some(...)  c) row.includes(...)                -> a
//  5. .flat() on a 2D array: a) flattens to 1D b) sorts it
//     c) removes duplicates                                 -> a
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * map  -> transform each row, returns a NEW array.
//  * reduce -> collapse a row into one value (sum/count).
//  * reduce(fn, 0) always - safe for empty arrays.
//  * includes("fail") = substring search; === = exact match.
//  * every() = all match; some() = at least one matches.
//  * flat().filter() = find cells across the whole table.
//  * The teacher's one-liner: scores.map(r => r.reduce((a,b)=>a+b))
//    = one total per row - the classic "sum each row" pattern.
//  * Real use: test summaries, failure collection, reports.
// =============================================================
