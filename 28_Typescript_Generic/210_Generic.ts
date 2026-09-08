// =============================================================
//  TOPIC: GENERIC FUNCTIONS - ONE FUNCTION, ANY TYPE (210)
//  A GENERIC function works with ANY type instead of one fixed
//  type. The <T> is a TYPE PLACEHOLDER: callers decide what T
//  is when they call the function.
//  getFirstResult<T> takes an array of T and returns the first
//  element of type T - whether T is number, string or boolean.
//  No separate functions needed for each type.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

// function getString(name: string): string {
//     return "Amit";
// }

// getString("pramod");
// // getString(123);

function getFirstResult<T>(result:T[]):T{
    return result[0]!; // ! = non null assertion operator
}

let firstNumber = getFirstResult<number>([200, 400, 500]);
let firstString= getFirstResult<string>(["Login", "Signup", "Cart"]);
let firstBoolean = getFirstResult<boolean>([true, false, true]);

console.log("First code:", firstNumber);
console.log("First test:", firstString);
console.log("First test:", firstBoolean);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  // function getString(name: string): string { return "Amit";
//  // }
//  // getString("pramod");
//  // getString(123);   <- commented out - would be an error
//    - The teacher's STARTING POINT (commented out): a plain
//      function locked to strings. getString(123) fails
//      because name is typed string.
//    - PROBLEM: you would need getNumber(), getBoolean()...
//      one function per type. Generics solve that.
//
//  function getFirstResult<T>(result: T[]): T {
//    - THE GENERIC FUNCTION.
//    - <T> declares a TYPE VARIABLE - a placeholder for the
//      real type, decided at the call site.
//    - result: T[] means "an array of T".
//    - : T means "returns a single T".
//    - If you call it with numbers, T = number; with strings,
//      T = string. The SAME function body serves all types.
//
//  return result[0]!;
//    - Returns the FIRST element of the array.
//    - ! is the NON-NULL ASSERTION OPERATOR: it tells
//      TypeScript "trust me, this is not undefined". Without
//      it, result[0] has type T | undefined (an empty array
//      would have no first element) and the return would fail
//      to compile under strict mode.
//
//  let firstNumber = getFirstResult<number>([200, 400, 500]);
//    - Call with T = number (written explicitly as <number>).
//    - firstNumber is typed NUMBER - the compiler knows it is
//      200, not any string.
//
//  let firstString = getFirstResult<string>(["Login", "Signup",
//  "Cart"]);
//    - Call with T = string -> firstString: string -> "Login".
//
//  let firstBoolean = getFirstResult<boolean>([true, false,
//  true]);
//    - Call with T = boolean -> firstBoolean: boolean -> true.
//
//  console.log("First code:", firstNumber);
//    -> First code: 200
//  console.log("First test:", firstString);
//    -> First test: Login
//  console.log("First test:", firstBoolean);
//    -> First test: true
//
//  Expected output:
//    First code: 200
//    First test: Login
//    First test: true
//
//  TYPE INFERENCE: writing <number> explicitly is optional -
//  getFirstResult([200, 400, 500]) lets TypeScript INFER
//  T = number from the argument.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A VENDING MACHINE that accepts any coin: put in rupees, get
//  rupees back; put in dollars, get dollars back. The machine
//  does not care WHICH currency - it returns the same currency
//  you inserted.
//  <T> is that "any currency" slot. getFirstResult<T> says:
//  "give me an array of ANY one type, and I return the first
//  item OF THAT SAME TYPE."
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: type INFERENCE - skip the <T> and let TypeScript
// figure it out from the argument
const inferredNumber = getFirstResult([10, 20, 30]);
const inferredString = getFirstResult(["a", "b"]);
console.log(inferredNumber);    // -> 10
console.log(inferredString);    // -> a
// Both still keep their types: number and string.

// Example 2: a generic with TWO type parameters
function pair<A, B>(first: A, second: B): [A, B] {
    return [first, second];
}
const p1 = pair<string, number>("status", 200);
const p2 = pair<number, boolean>(1, true);
console.log(p1);    // -> [ 'status', 200 ]
console.log(p2);    // -> [ 1, true ]

// Example 3: a generic ARROW function - same idea, modern
// syntax
const lastElement = <T,>(list: T[]): T => {
    return list[list.length - 1]!;
};
console.log(lastElement<number>([1, 2, 3]));    // -> 3
console.log(lastElement<string>(["x", "y"]));   // -> y
// (The trailing comma <T,> is a JSX-parser workaround; in a
//  .ts file plain <T> is fine too.)

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: generics with CONSTRAINTS - <T extends X> limits
// T to types that have X's shape
interface HasLength {
    length: number;
}
function longest<T extends HasLength>(a: T, b: T): T {
    return a.length >= b.length ? a : b;
}
console.log(longest<string>("short", "a much longer text"));
// -> a much longer text
console.log(longest<number[]>([1, 2], [1, 2, 3, 4]));
// -> [ 1, 2, 3, 4 ]
// T must have .length - strings and arrays do; numbers do not
// (longest<number>(1, 2) would be a compile error).

// Example 5: the SDET use - a generic assertion that works on
// any comparable value, keeping the TYPE of actual
function assertEqual<T>(actual: T, expected: T): void {
    const ok = actual === expected;
    console.log(
        (ok ? "PASS" : "FAIL") +
        " - expected " + expected + ", got " + actual
    );
}
assertEqual<number>(200, 200);
// -> PASS - expected 200, got 200
assertEqual<string>("Login", "Signup");
// -> FAIL - expected Signup, got Login
// assertEqual<number>(200, "200");
// -> ERROR - T cannot be both number and string at once.

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a generic FIRST-OF helper powering data-driven
// test rows - one function reads the first row of ANY typed
// test-data array
interface TestRow {
    id: number;
    name: string;
}
const userRows: TestRow[] = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
];
const codeRows: number[] = [404, 500, 502];
function firstRow<T>(rows: T[]): T {
    if (rows.length === 0) {
        throw new Error("Cannot take the first row of an empty array");
    }
    return rows[0]!;
}
const firstUser: TestRow = firstRow<TestRow>(userRows);
const firstCode: number = firstRow<number>(codeRows);
console.log("First user:", firstUser.name);
// -> First user: Alice
console.log("First code:", firstCode);
// -> First code: 404
// Note: firstRow uses a runtime guard instead of ! - safer
// than the non-null assertion when the array can be empty.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting <T> on the function but using T.
//     function getFirst(result: T[]): T  // ERROR - T is not
//     defined. The <T> declaration is mandatory.
//  MISTAKE 2: abusing `any` instead of a generic.
//     function getFirst(result: any[]): any loses ALL type
//     safety - callers get any back. <T> keeps the exact type.
//  MISTAKE 3: misusing ! on possibly-empty arrays.
//     result[0]! on an empty array returns undefined at
//     runtime (the ! only silences the compiler). Guard with
//     a length check when emptiness is possible.
//  MISTAKE 4: mixing types in one generic call.
//     getFirstResult<number>(["a", 1]) is an error - T[] must
//     be an array of ONE type.
//  MISTAKE 5: thinking <T> exists at runtime.
//     Type parameters are erased - generics are a compile-time
//     feature only.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Use generics when the SAME logic must serve multiple
//    types while preserving each type (arrays, wrappers,
//    assertions, data rows).
//  * Prefer T[] over any[] - generic keeps type safety.
//  * Add constraints (<T extends HasLength>) when the body
//    needs a guarantee about T.
//  * Prefer a runtime guard over ! for public helpers; reserve
//    ! for cases where you KNOW the value exists.
//  * Rely on inference for simple calls; write <T> explicitly
//    when it aids readability.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Java has generics too - same idea, different syntax.
//
//  | Concept        | TypeScript             | Java            |
//  |----------------|------------------------|-----------------|
//  | Generic fn     | function getFirst<T>(a: T[]): T | <T> T getFirst(T[] a) |
//  | Call with type | getFirst<number>(...)  | .<Number>getFirst(...) or inferred |
//  | Constraint     | <T extends HasLength>  | <T extends HasLength> |
//  | Erased?        | YES (types erased)     | YES (type erasure) |
//  | Primitives ok? | yes (<number>)         | no - needs wrapper <Integer> |
//
//  Similarities: angle-bracket type parameters, constraints
//  via extends, and type ERASURE at runtime in both.
//  Differences: TypeScript generics work with PRIMITIVES
//  directly (<number>); Java requires wrapper classes
//  (Integer). TS is fully erased with no runtime reflection;
//  Java keeps some generic metadata. TS allows generic arrow
//  functions and flexible inference; Java's is more rigid.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does <T> mean in getFirstResult<T>?
//     A: A type placeholder. The caller decides what T is -
//        number, string, boolean - and the function adapts.
//  Q2 (Beginner): What does the ! operator do here?
//     A: Non-null assertion: it tells TypeScript that
//        result[0] is not undefined, so the return type can be
//        T instead of T | undefined.
//  Q3 (Intermediate): What would happen WITHOUT the !?
//     A: Under strict mode, result[0] is T | undefined and
//        returning it as T is a compile error. (! only
//        silences the compiler; a length guard is safer.)
//  Q4 (Intermediate): Generic vs any - why prefer generic?
//     A: any discards type information (callers get any);
//        generic preserves the EXACT type through the function,
//        so downstream code stays type-checked.
//  Q5 (Senior SDET): Where do generic functions appear in
//     test frameworks?
//     A: Data-driven helpers (firstRow<T> for typed test
//     data), typed assertions (assertEqual<T>), API response
//     wrappers (wrapResponse<T>) and storage classes. They
//     remove duplication while keeping full compile-time
//     safety across the framework.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's three output lines, then run it.
//    2. Call getFirstResult with an array of your own numbers
//       and strings.
//    3. Write a generic middleElement<T>(list: T[]): T that
//       returns the middle item.
//  2 MEDIUM:
//    4. Write a generic reverseList<T>(list: T[]): T[] and
//       test it with strings and booleans.
//    5. Build assertEqual<T> (Example 5) and use it to compare
//       two objects of the same interface type.
//  1 HARD:
//    6. Build a data-driven helper library: firstRow<T> with a
//       runtime guard, a typed TestRow interface, and a
//       runDataDriven<T>(rows: T[], fn: (row: T) => void)
//       function that executes a test callback for every row -
//       then run it over user and product rows.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. getFirstResult<number>([200, 400, 500]) returns:
//     a) [200, 400, 500]   b) 200   c) 400          -> b
//  2. The ! operator is called:
//     a) the bang   b) non-null assertion operator
//     c) type guard                                   -> b
//  3. Without !, result[0] is typed:
//     a) T   b) T | undefined   c) any                -> b
//  4. Generic <T> is decided:
//     a) at runtime   b) at the call site (compile time)
//     c) by the compiler only                         -> b
//  5. "First test:" appears:
//     a) once   b) twice (string and boolean)   c) never -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Data-driven tests: generic row readers (firstRow<T>)
//    load typed test data from JSON/CSV.
//  * Typed assertions: assertEqual<T> keeps actual/expected
//    types aligned at compile time.
//  * API response wrappers: generic wrappers (see 212) type
//    the body of any endpoint response.
//  * Test-data storage: generic collections (see 211) store
//    status codes, names or whole objects safely.
//  * Framework utilities: any repeated "same logic, many
//    types" helper is a generic candidate.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Generic function: function name<T>(arg: T[]): T - one
//    function, any type, type preserved.
//  * T is decided per CALL: <number>, <string>, <boolean>.
//  * ! = non-null assertion (silences T | undefined).
//  * getFirstResult([200, 400, 500]) -> 200; (["Login",..]) ->
//    "Login"; ([true,..]) -> true.
//  * Constraints: <T extends HasLength> limits T.
//  * Generics are erased at runtime; they are compile-time
//    safety.
//  * Prefer runtime guards over ! in shared helpers.
//  * File output: First code: 200 / First test: Login / First
//    test: true.
// =============================================================
