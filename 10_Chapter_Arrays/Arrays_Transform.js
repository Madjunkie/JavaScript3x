

// ============================================================
// MAP  —  transforms every element, returns a new array (same length)
// ============================================================

/**
 * Map is generally used whenever we want to 
 * 3
 * transform the array into a new array of the same size.
 */

let scores = [45, 82, 91, 60, 73];

let grades = scores.map(item_score => item_score > 70 ? "Pass": "Fail");
console.log("Grades:", grades);

// --- Automation examples ---

// 1) Convert file paths into just the file names
let filePaths = [
    "C:/Reports/Jan/sales.csv",
    "C:/Reports/Jan/errors.log",
    "C:/Reports/Jan/backup.zip"
];
let fileNames = filePaths.map(fp => fp.split("/").pop());
console.log("File names:", fileNames);

// 2) Normalise test-case names to uppercase
let testCases = ["login", "checkout", "signup"];
let upperTests = testCases.map(tc => tc.toUpperCase());
console.log("Uppercase tests:", upperTests);

// 3) Extract a single property from an array of objects (API responses)
let users = [
    { id: 1, name: "Alice", email: "alice@dev.com" },
    { id: 2, name: "Bob",   email: "bob@dev.com" },
    { id: 3, name: "Carol", email: "carol@dev.com" }
];
let emails = users.map(u => u.email);
console.log("User emails:", emails);


// ============================================================
// FILTER  —  keeps elements that pass a test, returns a new array (may be shorter)
// ============================================================

let passing = scores.filter(s => s >= 70);
console.log("Passing scores:", passing);

// --- Automation examples ---

// 1) Keep only failed test results
let testResults = [
    { name: "TC-01", status: "pass" },
    { name: "TC-02", status: "fail" },
    { name: "TC-03", status: "pass" },
    { name: "TC-04", status: "fail" }
];
let failedTests = testResults.filter(tc => tc.status === "fail");
console.log("Failed tests:", failedTests);

// 2) Filter log entries by severity
let logs = [
    { level: "INFO",  msg: "Server started" },
    { level: "WARN",  msg: "Disk space low" },
    { level: "ERROR", msg: "Connection refused" },
    { level: "INFO",  msg: "Request received" },
    { level: "ERROR", msg: "Timeout exceeded" }
];
let errors = logs.filter(log => log.level === "ERROR");
console.log("Error logs:", errors);

// 3) Keep only non-empty strings (clean up user input / CSV rows)
let rawInput = ["Alice", "", "Bob", "  ", "Carol", null, "Dave"];
let clean = rawInput.filter(item => item && item.trim() !== "");
console.log("Clean input:", clean);


// ============================================================
// REDUCE  —  reduces the array to one single value (accumulator pattern)
// ============================================================

// 1) Sum all scores
let total = scores.reduce((acc, curr) => acc + curr, 0);
console.log("Total score:", total);

// 2) Build a lookup map from an array of objects
let userMap = users.reduce((map, user) => {
    map[user.id] = user.name;
    return map;
}, {});
console.log("User map (id → name):", userMap);


// ============================================================
// COMMON BEGINNER MISTAKES (map / filter / reduce)
// ============================================================
// MISTAKE 1: Using map when you wanted forEach (or vice versa).
//   map    -> returns a NEW array (transformed)
//   forEach-> returns undefined (just does something)
//   Wrong:  let result = arr.forEach(x => x * 2);  // undefined!
//
// MISTAKE 2: Using { } in a map callback and forgetting return.
//   Wrong:  scores.map(s => { s * 2 })   // [undefined x5]!
//   Right:  scores.map(s => { return s * 2; })
//   Right:  scores.map(s => s * 2)       // implicit return
//
// MISTAKE 3: Forgetting map/filter return NEW arrays —
//           they do NOT mutate the original.
//   Right:  let doubled = arr.map(...);   // arr unchanged
//
// MISTAKE 4: Forgetting reduce's initial value.
//   scores.reduce((acc, c) => acc + c)    // works for sum,
//   but scores.reduce((acc, c) => acc + c, 0) is SAFER for
//   empty arrays (no initial -> TypeError on empty!).
//
// MISTAKE 5: Calling filter and expecting the same length.
//   filter keeps only matches — length can shrink.

// ============================================================
// BEST PRACTICES
// ============================================================
// - map: same-length transformation (one value out per item).
// - filter: subset selection (keep items that pass the test).
// - reduce: boil the array down to ONE value (sum, map, count).
// - Always provide reduce's initial value.
// - Chain them: arr.filter(pred).map(transform) — readable.
// - In automation: map API data into test-ready shape,
//   filter out noise, reduce counts (pass/fail totals).

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: map vs forEach?
// A: map returns a new array; forEach returns undefined.
//
// Q: What does reduce do?
// A: Reduces an array to a single value using an
//    accumulator: arr.reduce((acc, item) => acc + item, 0).
//
// Q: Can you chain map and filter?
// A: Yes: arr.filter(x => x > 2).map(x => x * 2)

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   map [1,2,3] to [2,4,6].
// EASY 2:   filter [1,2,3,4] to keep even numbers.
// EASY 3:   reduce [1,2,3,4] to a sum.
// MEDIUM 4: map an array of objects to their .name values.
// MEDIUM 5: Chain filter -> map on scores.
// HARD 6:   reduce an array of test results into
//           {pass: 2, fail: 1} counts.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   const texts = await page.$$eval('li', els =>
//               els.map(e => e.textContent.trim()));
// CYPRESS:      cy.wrap(scores).filter(...).should(...);
// SELENIUM:     map element texts, filter visible elements.
// NODE.JS:      transform API payloads, count errors in logs.
// AUTOMATION:   map/filter/reduce are the daily bread of
//   test data preparation and result analysis.
// ============================================================

