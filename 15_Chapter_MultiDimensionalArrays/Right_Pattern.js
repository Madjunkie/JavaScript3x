// =============================================================
//  TOPIC: RIGHT-ALIGNED TRIANGLE PATTERN WITH NESTED LOOPS
//  A 2D-array-style printing problem: the outer loop controls
//  ROWS, the inner loop controls how many STARS per row.
//  Pattern (n = 3):
//      *
//      * *
//      * * *
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

// n = 3
// *
// * *
// * * *

const process = require("process");

let n = 3;
// for (let i = 1; i <= n; i++) {
//     for(let j=1;j<=i;j++){
//         process.stdout.write("*");
//     }
//     console.log("");  
// }
for (let i=0; i < n; i++) {
    for(let j=0;j<=i;j++){
        process.stdout.write("*");
    }
    console.log("");  
}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  let n = 3;  -> the pattern has 3 rows.
//
//  ACTIVE LOOP (0-based):
//  for (let i = 0; i < n; i++)     -> i = 0, 1, 2  (rows)
//    for (let j = 0; j <= i; j++)  -> j runs 0..i (stars)
//      process.stdout.write("*")   -> prints a star, NO newline
//    console.log("")               -> newline ends the row
//
//  Trace for n = 3:
//    i = 0: j = 0..0   -> 1 star   ->  *
//    i = 1: j = 0..1   -> 2 stars  ->  **
//    i = 2: j = 0..2   -> 3 stars  ->  ***
//
//  The KEY rule: row i gets (i + 1) stars.
//  That is why the inner condition is j <= i, NOT j < n.
//
//  COMMENTED-OUT LOOP (1-based) - same pattern:
//  for (let i = 1; i <= n; i++)     -> i = 1, 2, 3
//    for (let j = 1; j <= i; j++)   -> j = 1..i
//  Row 1 -> 1 star, row 2 -> 2 stars, row 3 -> 3 stars.
//  It produces the SAME triangle; only the starting values
//  differ (1..n vs 0..n-1).
//
//  Expected output:
//    *
//    **
//    ***
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: same triangle, 1-based, with spaces between stars
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += "* ";
    }
    console.log(row);
}
// ->
// * 
// * * 
// * * *

// Example 2: number pattern - same shape, different character
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += j + " ";
    }
    console.log(row);
}
// ->
// 1 
// 1 2 
// 1 2 3

// Example 3: decreasing triangle (mirror)
for (let i = n; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += "* ";
    }
    console.log(row);
}
// ->
// * * * 
// * * 
// *

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: count total stars without building the pattern
// (a direct math formula: n * (n + 1) / 2)
let totalStars = 0;
for (let i = 1; i <= n; i++) {
    totalStars += i;
}
console.log(totalStars); // 6
console.log((n * (n + 1)) / 2); // 6 (same, O(1) formula)

// Example 5: right triangle as a 2D array of strings
let triangle = [];
for (let i = 1; i <= n; i++) {
    let row = [];
    for (let j = 1; j <= i; j++) {
        row.push("*");
    }
    triangle.push(row);
}
console.log(triangle);
// -> [ [ '*', ], [ '*', '*' ], [ '*', '*', '*' ] ]
// (a 2D array with growing row lengths - a RAGGED array)

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  Parameterized pattern printer - reusable, no hard-coded 3.
// =============================================================

function printTriangle(size, char = "*") {
    for (let i = 1; i <= size; i++) {
        console.log(char.repeat(i));
    }
}
printTriangle(3);     // default star
// ->
// *
// **
// ***
printTriangle(4, "#"); // custom size and character
// ->
// #
// ##
// ###
// ####

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: inner condition j < n instead of j <= i.
//     Wrong:  every row gets n stars (a rectangle).
//     Right:  j <= i, so row i has exactly i + 1 stars.
//  MISTAKE 2: forgetting the newline after each row.
//     Wrong:  all stars print on one line: ******.
//     Right:  console.log("") after the inner loop.
//  MISTAKE 3: mixing 1-based and 0-based thinking.
//     If i starts at 1, use j <= i; if i starts at 0,
//     use j <= i (i+1 stars). Never j < i with 1-based.
//     Wrong (1-based): for (let j = 1; j < i; j++) -> too few.
//  MISTAKE 4: writing stars in the OUTER loop by mistake.
//     Wrong:  console.log("*") inside the outer loop only
//             prints n stars, no triangle.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Think in ROWS first, then how many items per row.
//  * Draw the trace on paper for n = 3 before coding.
//  * Keep the inner bound tied to i (j <= i), never a fixed n.
//  * console.log() inside the outer loop = one row per line.
//  * For a big pattern, use a function (printTriangle) instead
//    of repeating the loop with different hard-coded n.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  The triangle pattern is identical in both languages.
//
//  | Action            | JavaScript                  | Java                        |
//  |-------------------|-----------------------------|-----------------------------|
//  | 0-based triangle  | for (let i=0; i<n; i++){    | for (int i=0; i<n; i++){    |
//  |                   |   for (let j=0; j<=i; j++)  |   for (int j=0; j<=i; j++)  |
//  |                   |     System...               |   ...                       |
//  |                   | }                            | }                           |
//  | Print no newline  | process.stdout.write("*")   | System.out.print("*")       |
//  | Newline           | console.log("")             | System.out.println()        |
//  | Repeat char       | "*".repeat(i)               | "*".repeat(i) (Java 11+)    |
//  | 2D row sizes      | row lengths can differ      | must be a ragged array      |
//
//  Similarities: same nested-loop structure, same row/star
//  counting, same print-without-newline idea.
//  Differences: Java needs System.out.print(); JS uses
//  process.stdout.write(). Both languages can build the same
//  right triangle.
// =============================================================

// =============================================================
//  SECTION 8 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Pattern loops teach the exact index math used when reading
//    grids and tables: row i, cell j.
//  * Building test data: the 2D-array version of the triangle
//    (Section 3, Example 5) is how you generate growing test
//    data sets - e.g. increasing numbers of users per run.
//  * Playwright: scraping a table means looping rows and
//    columns with the same nested for pattern.
//  * CSV generation: rows of varying length (ragged arrays)
//    appear in real data; the triangle is the simplest practice.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): Why does row i get i + 1 stars in the
//     0-based loop?
//     A: Because the inner loop runs while j <= i, which
//        executes i + 1 times.
//  Q2 (Beginner): What happens if the inner condition is
//     j < n instead of j <= i?
//     A: Every row gets n stars - a rectangle, not a triangle.
//  Q3 (Intermediate): 1-based vs 0-based loop - are they
//     equivalent?
//     A: Yes. i = 1..n with j <= i gives the same triangle as
//        i = 0..n-1 with j <= i.
//  Q4 (Senior SDET): How would you print a right triangle for
//     any n without hard-coding?
//     A: Wrap it in a function printTriangle(size) and use
//        size as the loop bound, or use "*".repeat(i).
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Print a right triangle of n = 4 stars.
//    2. Print the same triangle but with the numbers 1..i.
//    3. Print a triangle of '#' with n = 2.
//  2 MEDIUM:
//    4. Print an inverted (decreasing) triangle.
//    5. Print a right-aligned triangle (stars on the right):
//           *
//          **
//         ***
//  1 HARD:
//    6. Write a function printPyramid(n) that prints a full
//       pyramid (centered) using nested loops.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. Row i (0-based) has: a) i stars  b) i+1 stars  c) n stars -> b
//  2. The inner loop bound for a right triangle is:
//     a) j < n  b) j <= i  c) j <= n                            -> b
//  3. process.stdout.write("*") prints: a) with newline
//     b) without newline  c) both                               -> b
//  4. The 1-based loop i = 1..n with j <= i gives:
//     a) same triangle  b) rectangle  c) error                  -> a
//  5. console.log("") inside the outer loop:
//     a) starts a new row  b) clears the screen  c) does nothing -> a
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * Right triangle = row i has i + 1 stars.
//  * Outer loop = rows; inner loop = stars per row.
//  * Inner bound must be j <= i (never j < n).
//  * process.stdout.write = no newline; console.log("") = new row.
//  * 1-based and 0-based loops both work; keep them consistent.
//  * Reusable version: function printTriangle(size, char).
//  * Real use: table/grid reading, test-data generation,
//    CSV of varying row lengths, interview warm-ups.
// =============================================================
