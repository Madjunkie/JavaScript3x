// =============================================================
//  TOPIC: READING & LOOPING THROUGH 2D ARRAYS
//  A 2D array is a table (grid): rows on the outside, columns
//  on the inside.
//  This file shows 3 ways to walk through a 2D array:
//    1. classic nested for loop  -> full control (indexes)
//    2. for...of                  -> cleaner, no indexes
//    3. forEach                   -> functional style
//  All 3 print the SAME table - only the style differs.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

let grid = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

console.log(grid[0][0])
// grid[2][1]; 
// grid[1][2];

grid[0][0] = 99;
console.log(grid);

console.log(grid.length); // 3 — number of rows
console.log(grid[0].length);

console.log(grid[grid.length - 1][grid[0].length - 1]);
console.log(grid[2][2]);

let testMatrix = [
    ["login", "pass", 200],
    ["checkout", "fail", 404],
    ["search", "pass", 180]
];

for(let i=0;i< testMatrix.length;i++){
    for(let j=0;j< testMatrix[i].length;j++){
        process.stdout.write(testMatrix[i][j]+" ");
    }
    console.log("");
}

console.log(" --------- ");

for (let row of testMatrix) {
    for (let cell of row) {
        process.stdout.write(cell + " ")
    }
    console.log();
}
console.log(" --------- ");

// forEach
testMatrix.forEach(row => {
    row.forEach(cell => process.stdout.write(cell + " "));
    console.log();
});

console.log(" --------- ");

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  let grid = [ [10,20,30], [40,50,60], [70,80,90] ];
//    -> 3 rows, each row is its own array. A 2D array is just
//       an array whose elements are arrays.
//
//  console.log(grid[0][0])          -> 10
//    grid[0] is the first row [10,20,30]; [0] picks the cell 10.
//    ROW first, then COLUMN.
//
//  grid[0][0] = 99;
//    Writes 99 into the top-left cell. Row 0 becomes [99,20,30].
//    console.log(grid) prints the whole updated table.
//
//  grid.length       -> 3  (number of ROWS)
//  grid[0].length    -> 3  (number of COLUMNS of row 0)
//
//  grid[grid.length - 1][grid[0].length - 1]  -> 90
//    "Last row, last column" computed dynamically:
//    grid[2][2] on a 3x3 grid - same as the next line.
//    Why dynamic? If the grid grows to 5x5, the formula still
//    finds the bottom-right cell without changing the code.
//
//  testMatrix: each row is one test case, columns are
//  [action, status, httpCode]. Mixed types are legal.
//
//  THE THREE LOOPS:
//  Loop 1 (for i/j):   classic index loop. i = row index,
//                      j = column index.
//  Loop 2 (for...of):  row is the inner array directly,
//                      no indexes needed.
//  Loop 3 (forEach):   functional style with arrow functions.
//
//  Expected output of all three loops (identical):
//    login pass 200
//    checkout fail 404
//    search pass 180
//  process.stdout.write(...) prints WITHOUT a newline, so each
//  cell stays on the same line; console.log("") adds the
//  newline at the end of each row.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: find a value with a nested for loop
let attendance = [
    ["Aman", "present"],
    ["Riya", "absent"],
    ["Kiran", "present"]
];
for (let i = 0; i < attendance.length; i++) {
    for (let j = 0; j < attendance[i].length; j++) {
        if (attendance[i][j] === "absent") {
            console.log("Absent student found at row " + i + ", col " + j);
        }
    }
}
// -> Absent student found at row 1, col 1

// Example 2: build a multiplication table 1..3 as a 2D array
let table = [];
for (let i = 1; i <= 3; i++) {
    let row = [];
    for (let j = 1; j <= 3; j++) {
        row.push(i * j);
    }
    table.push(row);
}
console.log(table);
// -> [ [ 1, 2, 3 ], [ 2, 4, 6 ], [ 3, 6, 9 ] ]

// Example 3: count total cells with a for...of loop
let totalCells = 0;
for (let row of grid) {
    totalCells += row.length;
}
console.log(totalCells); // 9 (3 rows x 3 columns)

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: forEach with index - find which row holds a failure
testMatrix.forEach((row, i) => {
    if (row.includes("fail")) {
        console.log("Failure in row " + i + ": " + row.join(" -> "));
    }
});
// -> Failure in row 1: checkout -> fail -> 404

// Example 5: sum one column (all HTTP codes) with for...of
let codeTotal = 0;
for (let row of testMatrix) {
    codeTotal += row[2];
}
console.log(codeTotal); // 200 + 404 + 180 = 784

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  Flatten a 2D array into 1D with .flat(), then filter.
// =============================================================

let flat = testMatrix.flat();
console.log(flat);
// -> [ 'login', 'pass', 200, 'checkout', 'fail', 404, 'search', 'pass', 180 ]

let failures = flat.filter(item => item === "fail");
console.log(failures); // -> [ 'fail' ]

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: grid[i] (a whole row) when you meant grid[i][j].
//     Wrong:  console.log(grid[0]);      // prints the row array
//     Right:  console.log(grid[0][0]);   // prints one cell
//  MISTAKE 2: forgetting the inner loop -> you print whole rows
//     as arrays instead of individual cells.
//  MISTAKE 3: hard-coding bounds (i < 3) breaks when the array
//     grows. Always loop with .length.
//  MISTAKE 4: order confusion - it is grid[row][col], NOT
//     grid[col][row]. On a non-square grid that silently reads
//     the wrong cell (or undefined).
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Outer loop = rows, inner loop = columns (row-major order).
//  * Loop with .length so ragged arrays still work.
//  * Use for...of / forEach when you do NOT need the index;
//    use the classic for loop when you DO (i, j).
//  * process.stdout.write is great for building a row; for a
//    quick print, row.join(" ") is simpler.
//  * Mixed-type rows are legal (strings + numbers) - remember
//    when comparing: 404 (number) !== "404" (string).
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  JS 2D array ~= int[][] / String[][] in Java
//
//  | Action           | JavaScript              | Java                       |
//  |------------------|-------------------------|----------------------------|
//  | Declare          | let g = [[1,2],[3,4]]; | int[][] g = {{1,2},{3,4}}; |
//  | Read a cell      | g[1][0]                 | g[1][0]                    |
//  | Rows count       | g.length                | g.length                   |
//  | Columns of row 0 | g[0].length             | g[0].length                |
//  | Rows differ?     | YES, always allowed     | Only if declared that way  |
//  | Print            | console.log(g[0][0])    | System.out.println(g[0][0])|
//
//  Similarities: same [row][col] notation, same .length for
//  both dimensions, same nested-loop pattern.
//  Differences: JS rows can mix types and lengths freely;
//  Java needs a declared type (int[][], String[][]).
// =============================================================

// =============================================================
//  SECTION 8 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test data tables: each row = one test case, each column =
//    one input/expected value -> data-driven testing.
//  * Playwright: reading a web table -> cells map to grid[row][col].
//  * CSV / Excel readers: every line becomes an inner array.
//  * The three loop styles matter in real frameworks:
//      - classic for: when you need the index (row number in a
//        report),
//      - for...of: simplest way to read rows,
//      - forEach: chains naturally with filter/map (e.g. collect
//        all failing rows).
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does grid[0].length mean?
//     A: The number of columns in the FIRST row.
//  Q2 (Beginner): What does grid[grid.length - 1] give you?
//     A: The LAST row of the grid.
//  Q3 (Intermediate): Three ways to loop a 2D array?
//     A: for (i/j indexes), for...of (row values), forEach.
//  Q4 (Senior SDET): Why loop with .length instead of a fixed 3?
//     A: The table may grow; hard-coded bounds break and are a
//        classic source of incorrect data handling.
//  Q5 (Senior SDET): Ragged rows - how do you guard the inner loop?
//     A: Use grid[i].length as the inner bound, never grid[0].length.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Print the middle cell (row 1, col 1) of grid.
//    2. Print the number of rows and columns of testMatrix.
//    3. Change grid's bottom-right cell to 100 and print it.
//  2 MEDIUM:
//    4. Count how many "pass" strings exist in testMatrix.
//    5. Print every row of testMatrix with row.join(" | ").
//  1 HARD:
//    6. Write a function transpose(grid) that swaps rows and
//       columns and returns the new 2D array.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. grid[1][2] reads: a) row1 col2  b) row2 col1  c) error -> a
//  2. grid.length counts: a) rows  b) columns  c) cells    -> a
//  3. for (let row of grid) gives you: a) rows one by one
//     b) cells one by one  c) indexes                      -> a
//  4. forEach is best when: a) you need i/j indexes
//     b) you only need each row/cell  c) never             -> b
//  5. process.stdout.write prints: a) with newline
//     b) without newline  c) both                          -> b
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * 2D array = array of arrays. Read grid[row][col].
//  * Rows: grid.length. Columns of a row: grid[i].length.
//  * Last cell: grid[grid.length-1][grid[0].length-1].
//  * 3 loop styles: for (indexes), for...of (values),
//    forEach (functional) - all print the same table.
//  * process.stdout.write = no newline; console.log("") ends row.
//  * Outer = rows, inner = columns. Use .length, never fixed 3.
//  * Real use: test-data tables, web tables (Playwright), CSV.
// =============================================================
