// =============================================================
//  TOPIC: CALLBACKS THAT RETURN A VALUE
//  A callback can RETURN a value. The function that receives
//  the callback can capture that return value and use it -
//  here, calculate() calls the callback and returns whatever
//  the callback returns. This is the same idea as Java's
//  Function<T, R> / BiFunction: pass behaviour, get a result.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

function calculate(a, b, operation) {
    return operation(a, b);
}

let sum = calculate(10, 5, function (x, y) {
    return x + y;
});

console.log(sum);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  function calculate(a, b, operation) {
//      return operation(a, b);
//  }
//  calculate receives THREE arguments:
//    - a         -> first number (10)
//    - b         -> second number (5)
//    - operation -> a FUNCTION (the callback)
//  Inside, it CALLS the callback with a and b:
//      operation(10, 5)
//  and immediately RETURNS whatever the callback returns.
//  calculate itself does not know HOW to combine the numbers -
//  the caller decides via the callback. That is the power:
//  the same calculate can add, subtract, multiply, divide...
//  without changing calculate at all.
//
//  let sum = calculate(10, 5, function (x, y) {
//      return x + y;
//  });
//  The anonymous callback adds x + y and returns 15.
//  calculate returns that 15, and `sum` stores it.
//
//  console.log(sum);
//  Prints the stored value.
//
//  Expected output:
//    15
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: reuse calculate for subtraction and multiplication
let difference = calculate(10, 5, function (x, y) {
    return x - y;
});
let product = calculate(10, 5, function (x, y) {
    return x * y;
});
console.log("Difference: " + difference);
console.log("Product: " + product);
// -> Difference: 5
// -> Product: 50

// Example 2: arrow function - shorter syntax, same behaviour
let division = calculate(20, 4, (x, y) => x / y);
console.log("Division: " + division);
// -> Division: 5

// Example 3: the callback decides the STRING too
function describe(a, b, formatter) {
    return formatter(a, b);
}
let sentence = describe("JS", "Java", function (x, y) {
    return x + " is different from " + y;
});
console.log(sentence);
// -> JS is different from Java

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: the classic array method that uses a returning
// callback - map() calls the callback for every element and
// builds a NEW array from the returned values
let marks = [40, 55, 80];
let passMarks = marks.map(function (mark) {
    return mark >= 50 ? "PASS" : "FAIL";
});
console.log(passMarks);
// -> [ 'FAIL', 'PASS', 'PASS' ]
// 40 is below 50 -> FAIL; 55 and 80 -> PASS.

// Example 5: a comparator - same sort, different rules
function sortItems(items, compare) {
    return items.slice().sort(compare);
}
let numbers = [3, 1, 2];
let ascending = sortItems(numbers, (a, b) => a - b);
let descending = sortItems(numbers, (a, b) => b - a);
console.log("Ascending: " + ascending);
console.log("Descending: " + descending);
// -> Ascending: 1,2,3
// -> Descending: 3,2,1

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  Strategy pattern in action: one runner, many strategies.
//  This is exactly how real frameworks plug in different
//  behaviour (browsers, reporters, authentication) without
//  changing the core.
// =============================================================

function runStrategy(data, strategy) {
    return strategy(data);
}

let browserStrategy = function (data) {
    return "Launching " + data.browser + " v" + data.version;
};
let reporterStrategy = function (data) {
    return "Report saved to " + data.output + " (" + data.format + ")";
};

console.log(runStrategy({ browser: "Chrome", version: 120 }, browserStrategy));
console.log(runStrategy({ output: "./results", format: "html" }, reporterStrategy));
// -> Launching Chrome v120
// -> Report saved to ./results (html)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting the `return` inside the callback.
//     Wrong:  calculate(10, 5, (x, y) => { x + y; });
//             // returns undefined -> sum is undefined
//     Right:  calculate(10, 5, (x, y) => x + y);   // implicit
//     Right:  calculate(10, 5, (x, y) => { return x + y; });
//  MISTAKE 2: using () => {} when you need to return an
//     OBJECT - the braces look like a body, not an object.
//     Wrong:  marks.map(m => { result: "PASS" });
//             // returns undefined
//     Right:  marks.map(m => ({ result: "PASS" }));
//  MISTAKE 3: passing the RESULT instead of the function.
//     Wrong:  calculate(10, 5, x + y);   // runs x + y NOW
//     Right:  calculate(10, 5, (x, y) => x + y);
//  MISTAKE 4: forgetting calculate RETURNS the value - if you
//     do not store or log it, the result disappears.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * If the callback computes a value, ALWAYS return it -
//    the caller can then use the function's return value.
//  * Prefer arrow functions with implicit return for short
//    single-expression callbacks: (x, y) => x + y.
//  * For array work, use map/filter/reduce - they are the
//    "returning callback" utilities built into the language.
//  * The strategy pattern (Section 4) keeps framework code
//    open for extension without modification.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  calculate(a, b, operation) is the same shape as Java's
//  BiFunction<T, U, R> or a method taking a lambda.
//
//  | Concept          | JavaScript                 | Java                           |
//  |------------------|----------------------------|--------------------------------|
//  | Callback returns | function (x, y) { return } | BiFunction<Integer,Integer,Integer> |
//  | Short lambda     | (x, y) => x + y             | (x, y) -> x + y                |
//  | Map transform    | arr.map(x => x * 2)         | list.stream().map(x -> x * 2)  |
//  | Sort comparator  | (a, b) => a - b             | (a, b) -> a - b                |
//  | Type of params   | Any (dynamic)               | Declared (generics)            |
//
//  Similarities: both pass a function/lambda and get a value
//  back; arrow and lambda syntax are nearly identical.
//  Differences: JS is dynamically typed - calculate accepts
//  numbers OR strings; Java requires the generic types.
//  Java streams are lazy and can run in parallel; JS array
//  methods run eagerly, one element at a time.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does calculate(10, 5, fn) return?
//     A: Whatever the callback fn returns - here, 15.
//  Q2 (Beginner): What happens if the callback has no return?
//     A: The callback returns undefined, so calculate returns
//        undefined too.
//  Q3 (Intermediate): What is the difference between a
//     callback that returns a value and one that just runs?
//     A: The first produces data the caller can use; the
//        second is a "notification" (like console.log).
//  Q4 (Intermediate): Name three array methods whose callbacks
//     return values.
//     A: map (new array), filter (matching elements),
//        reduce (accumulated value).
//  Q5 (Senior SDET): How would you use a returning callback
//     in a framework?
//     A: Strategy injection - one core function, many
//        behaviours (browser launchers, reporters, data
//        formatters), like runStrategy in Section 4.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Use calculate to compute 8 % 3 with an anonymous
//       function and print the result.
//    2. Rewrite the sum call using an arrow function.
//    3. Write combine(x, y, fn) that returns fn(x, y), and use
//       it to concatenate two strings.
//  2 MEDIUM:
//    4. Use map to convert ["1", "2", "3"] into numbers
//       [1, 2, 3] - the callback must return Number(str).
//    5. Use reduce to sum [10, 20, 30] - the callback returns
//       accumulator + current.
//  1 HARD:
//    6. Build a tiny validator: validate(value, rules) where
//       rules is an array of callbacks; each callback returns
//       true/false, and validate returns all messages from
//       failing rules.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. calculate(10, 5, (x, y) => x * y) returns:
//     a) 15  b) 50  c) undefined                             -> b
//  2. If the callback forgets `return`, calculate returns:
//     a) 0  b) NaN  c) undefined                             -> c
//  3. (x, y) => x + y is the same as:
//     a) function (x, y) { x + y; }
//     b) function (x, y) { return x + y; }
//     c) x + y                                               -> b
//  4. map() builds: a) a new array from returned values
//     b) the same array modified  c) nothing                 -> a
//  5. In sortItems, the callback decides: a) the array length
//     b) the sort order  c) the variable name                -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Transforming test data: rows.map(row => row.trim()) -
//    the callback returns cleaned values.
//  * Extractors: response.data.map(item => item.id) collects
//    ids for assertions.
//  * Sorters for reports: results.sort((a, b) => b.duration -
//    a.duration) - slowest tests first.
//  * Strategy injection in frameworks: one runner function,
//    pluggable callbacks for browsers, reporters, or
//    authentication - the same idea as Section 4.
//  * Playwright custom assertions often use a callback that
//    returns a boolean: expect.poll(() => isReady()).
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * A callback can RETURN a value; the caller captures it.
//  * calculate(a, b, operation) returns operation(a, b).
//  * Missing return -> undefined (classic silent bug).
//  * Arrow implicit return: (x, y) => x + y.
//  * Object literal inside arrow needs parentheses:
//    m => ({ result: "PASS" }).
//  * map / filter / reduce / sort are built-in returning
//    callbacks.
//  * Same function, different behaviour = strategy pattern.
//  * Real use: data transformation, sorting, strategy
//    injection, custom assertions.
// =============================================================
