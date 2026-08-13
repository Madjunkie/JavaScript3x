let [first, second, third] = [10, 20, 30];

console.log(first);
console.log(second);
console.log(third);

// Rest pattern (...) — collects everything left over into a NEW array.
// Note: cannot reuse first/second/third here, `let` cannot be redeclared
// in the same scope (SyntaxError: Identifier has already been declared).
let [a, b, ...rest] = [10, 20, 30, 40, 50];
console.log(a);    // 10
console.log(b);    // 20
console.log(rest); // [30, 40, 50]

// Default values — used only when the slot is undefined
let [x = 1, y = 2, z = 99] = [10, 20];
console.log(x, y, z); // 10 20 99

// Skip elements with a hole, and swap without a temp variable
let [, , thirdOnly] = [10, 20, 30];
console.log(thirdOnly); // 30

let p = 1, q = 2;
[p, q] = [q, p];
console.log(p, q); // 2 1

// ============================================================
// COMMON BEGINNER MISTAKES (destructuring)
// ============================================================
// MISTAKE 1: Redeclaring the same variable twice.
//   let [a] = [1];  let [a] = [2];  // SyntaxError!
//   Truth:  let cannot be redeclared in the same scope.
//   Right:  use different names, or destructure in ONE line:
//           let [a, b, ...rest] = ...
//
// MISTAKE 2: Forgetting defaults for missing slots.
//   let [x] = [];  // x is undefined, not an error!
//   Right:  let [x = 1] = [];  // x -> 1 (default kicks in)
//
// MISTAKE 3: Trying to destructure the wrong side.
//   Wrong:  [10, 20] = [a, b];   // a,b undefined
//   Right:  [a, b] = [10, 20];
//
// MISTAKE 4: Confusing array destructuring with object
//           destructuring.
//   Array:   let [a, b] = [1, 2];      // positions
//   Object:  let {a, b} = {a:1, b:2};  // names
//   They use different brackets!

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use destructuring for clean multiple returns:
//   const [status, code] = apiCall();
// - Use default values for optional slots: [x = 1].
// - Use rest to grab "everything else": [first, ...rest].
// - Swap values with [a, b] = [b, a] (no temp variable).
// - In automation: destructure config/API responses directly.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is array destructuring?
// A: Unpacking array values into variables by position:
//    let [a, b] = [1, 2];
//
// Q: How do you skip an element?
// A: Leave an empty slot: let [, , third] = [1,2,3];
//
// Q: How do you swap two variables without a temp?
// A: [a, b] = [b, a];

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Destructure [7, 8] into a, b.
// EASY 2:   Destructure [1,2,3,4] into first + rest.
// EASY 3:   Destructure with defaults: [x=5] = [].
// MEDIUM 4: Skip the middle element of [1,2,3].
// MEDIUM 5: Swap x and y with destructuring.
// HARD 6:   Destructure a function's array return:
//           const [age, name] = getUser();

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   const [page, context] = await Promise.all([...]);
// CYPRESS:      const [title, url] = await Promise.all([...]);
// SELENIUM:     destructure data rows from tables.
// NODE.JS:      const [err, result] = maybeAsync();  // patterns
// AUTOMATION:   destructure API responses, config arrays,
//   and multiple promises into clean variables.
// ============================================================