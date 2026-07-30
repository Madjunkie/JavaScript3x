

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

