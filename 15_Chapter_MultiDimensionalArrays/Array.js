// =============================================================
//  TOPIC: MULTI-DIMENSIONAL ARRAYS (arrays inside arrays)
//  A 1D array is a single row:        ["pass", "fail", "pass"]
//  A 2D array is a table (grid):      [ [1,2,3], [4,5,6], [7,8,9] ]
//  A 3D array is a stack of grids:    [ [ [1], [2] ], [ [3], [4] ] ]
//  Think of a 2D array like an Excel sheet: rows and columns.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

// 1D array,list - duplicate element
let results = ["pass", "fail", "pass"];



// 2D — array of arrays (like a table/grid)
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

let mad = [
    [1,2,3,4] //1x4
]

let grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

for(let i=0;i<3;i++){
    for(let j=0;j<3;j++){
        process.stdout.write(grid[i][j]+"");
    }
    console.log("");
}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS
//  grid[i][j]  ->  i picks the ROW, j picks the COLUMN.
//  Outer loop i = 0,1,2  (rows).  Inner loop j = 0,1,2 (columns).
//  It prints each row as one line:
//    123
//    456
//    789
//  process.stdout.write prints WITHOUT a newline; console.log("")
//  prints the newline after each row.
// =============================================================

// =============================================================
//  SECTION 2 - READING A 2D ARRAY (row/column mental model)
//  grid = [
//      [1, 2, 3],   <- row 0
//      [4, 5, 6],   <- row 1
//      [7, 8, 9]    <- row 2
//  ];
//  grid[0][0] = 1    grid[0][1] = 2    grid[0][2] = 3
//  grid[1][0] = 4    grid[1][1] = 5    grid[1][2] = 6
//  grid[2][0] = 7    grid[2][1] = 8    grid[2][2] = 9
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES
// =============================================================

// Example 1: access one cell
let ticTacToe = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    ["O", "X", "X"]
];
console.log(ticTacToe[0][0]);   // X  (top-left)
console.log(ticTacToe[2][2]);   // X  (bottom-right)

// Example 2: update one cell
ticTacToe[1][1] = "O";          // already O - no visible change
console.log(ticTacToe[1][1]);   // O

// Example 3: count rows and columns
console.log(ticTacToe.length);       // 3 rows
console.log(ticTacToe[0].length);    // 3 columns

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: loop through a 2D array with forEach
let grid2 = [
    [1, 2],
    [3, 4]
];
grid2.forEach(function (row) {
    console.log(row.join(" "));   // "1 2" then "3 4"
});

// Example 5: build a 2D array dynamically (rows of zeros)
let rows = 3;
let cols = 4;
let zeroGrid = [];
for (let i = 0; i < rows; i++) {
    let row = [];
    for (let j = 0; j < cols; j++) {
        row.push(0);
    }
    zeroGrid.push(row);
}
console.log(zeroGrid);
// [ [ 0, 0, 0, 0 ], [ 0, 0, 0, 0 ], [ 0, 0, 0, 0 ] ]

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE
//  Sum all numbers in a 2D array (nested reduce / double loop)
// =============================================================

let sales = [
    [10, 20],
    [30, 40],
    [50, 60]
];

let total = 0;
for (let i = 0; i < sales.length; i++) {
    for (let j = 0; j < sales[i].length; j++) {
        total = total + sales[i][j];
    }
}
console.log(total);   // 210

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Always loop with .length, not hard-coded 3 (rows may grow).
//  * Use row-major order: outer loop = rows, inner loop = columns.
//  * Use meaningful names: grid[row][col] beats grid[i][j].
//  * For display, row.join(" ") is cleaner than stdout.write.
//  * Beware ragged arrays: each row may have a different length.
// =============================================================

// =============================================================
//  SECTION 7 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: grid[3][0] on a 3-row array -> undefined (no crash).
//     Always loop while i < grid.length.
//  MISTAKE 2: hard-coding 3 in the loop breaks if the array grows.
//     Correct: for (let i=0; i<grid.length; i++).
//  MISTAKE 3: using grid[0] (a row) when you meant grid[0][0] (a cell).
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Beginner: What is a 2D array?
//  Answer: An array where each element is itself an array (a grid).
//  Intermediate: How do you read the cell at row 2, column 3?
//  Answer: grid[2][3] (row first, then column).
//  Senior SDET: How do you handle a ragged 2D array?
//  Answer: Loop with grid[i].length for the inner bound, not a
//  fixed number.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a 2x2 array and print the bottom-right cell.
//    2. Print the number of rows and columns of any 2D array.
//    3. Change one cell of a 2D array and print the whole array.
//  2 MEDIUM:
//    4. Loop and print each row on its own line (any size).
//    5. Find the maximum value in a 2D array.
//  1 HARD:
//    6. Write a function transpose(matrix) that swaps rows and
//       columns (3x3 becomes 3x3 with flipped cells).
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. A 2D array is: a) array of arrays b) array of numbers
//     c) object                                        -> a
//  2. grid[1][2] reads: a) row1 col2 b) row2 col1 c) error -> a
//  3. grid.length gives: a) rows b) columns c) cells   -> a
//  4. grid[0].length gives: a) columns of row 0 b) rows
//     c) total                                         -> a
//  5. Outer loop in row-major printing = a) rows b) cols
//     c) both                                          -> a
// =============================================================

// =============================================================
//  SECTION 11 - REAL PROJECT USAGE (SDET)
//  * Test data tables: rows of test cases (2D arrays).
//  * Playwright: tables in the DOM map naturally to 2D arrays.
//  * Excel/CSV readers: each row becomes an inner array.
//  * Grid/board automation: coordinates map to grid[row][col].
//  * Node.js: matrices for calculations, config grids.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * 2D array = array of arrays = table with rows & columns.
//  * Read: grid[row][col] (row first!).
//  * Loop: outer = rows, inner = columns.
//  * Use .length for both bounds (handles ragged arrays).
//  * Display a row: row.join(" ").
//  * Build dynamically with nested loops + push.
//  * Real use: test data tables, CSV, grids, boards.
// =============================================================
