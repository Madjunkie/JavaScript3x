// ============================================================
// Scope in Functions (Closure.js)
// Concept: WHERE a variable can be seen (scope), and the fact
// that inner functions can "remember" the variables around them.
// ============================================================

let env = "staging";  // global scope

function setupConfig() {
    let timeout = 3000;   // local scope
    console.log(env);     // ✅ can access global
    console.log(timeout); // ✅ can access local
}

setupConfig();
console.log(env);
// console.log(timeout); // ❌ ReferenceError — not accessible outside
// (commented out so the script runs; uncomment to see the error)

// ============================================================
// SECTION 1 - GLOBAL vs LOCAL SCOPE (the map of visibility)
// ============================================================
// GLOBAL  = declared outside any function -> visible EVERYWHERE
// LOCAL   = declared inside a function    -> visible ONLY inside it
//
//          GLOBAL SCOPE
//   +-------------------------------------------+
//   |  let env = "staging";                     |
//   |  function setupConfig() {                 |
//   |      let timeout = 3000;  <- LOCAL        |
//   |  }                                        |
//   +-------------------------------------------+
// env    -> visible everywhere
// timeout-> visible ONLY inside setupConfig

// ============================================================
// SECTION 2 - INNER FUNCTIONS CAN SEE OUTER VARIABLES
// (the foundation of closures)
// ============================================================

// ---- 
let g_x = 10;

function outer() {
    let x = 10;

    function inner() {
        let y = 20;
        console.log(x);  // ✅ inner can access outer's variables
    }

    inner();
    // console.log(y); // ❌ outer cannot access inner's variables
}

outer();

// ============================================================
// SECTION 3 - THE RULES OF SCOPE (3 simple rules)
// ============================================================
// RULE 1: A function can read variables from OUTSIDE itself.
// RULE 2: The OUTSIDE cannot read variables from INSIDE a function.
// RULE 3: An inner function can read its outer function's variables
//         (this is how closures are born).
//
//    outer (can see: g_x, x)
//      inner (can see: g_x, x, y)
//
// Visibility flows OUTWARD -> INWARD. Never inward -> outward.

// ============================================================
// SECTION 4 - COMMON BEGINNER MISTAKES
// ============================================================
// MISTAKE 1: Using a local variable outside its function.
//   Wrong:  console.log(timeout);  // ReferenceError
//   Right:  log it INSIDE setupConfig, or return it out.
//
// MISTAKE 2: Thinking `let` inside a block leaks out.
//   Wrong:  if (true) { let x = 1; }  console.log(x);  // error
//   Right:  declare x OUTSIDE the block if you need it later.
//
// MISTAKE 3: Shadowing (same name, different meaning).
//   let x = 1;  function f() { let x = 2; }  // two DIFFERENT x's
//   Right:  rename one, or understand inner wins inside f.

// ============================================================
// SECTION 5 - BEST PRACTICES
// ============================================================
// - Avoid global variables when possible (they cause name clashes).
// - Keep variables as LOCAL as possible (closer = safer).
// - Prefer let/const over var (var ignores block scope).
// - If a function needs a value, PASS it as a parameter
//   instead of reaching into the global scope.
// - This scope rule is exactly WHY closures "remember" state.

// ============================================================
// SECTION 6 - INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is scope in JavaScript?
// A: The region of code where a variable can be accessed.
//
// Q: Difference between global and local scope?
// A: Global = outside functions, visible everywhere.
//    Local = inside a function, visible only there.
//
// Q: Can an inner function see outer variables? Can outer see inner?
// A: Inner CAN see outer. Outer CANNOT see inner.
//
// Q: What makes a closure possible?
// A: An inner function keeping access to its outer function's
//    variables even after the outer function finishes.

// ============================================================
// SECTION 7 - PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Declare a global variable and log it inside a function.
// EASY 2:   Declare a local variable and try to log it outside
//           (you'll get an error — that's expected!).
// EASY 3:   Create outer() and inner(); have inner log outer's x.
// MEDIUM 4: Predict the output of the code above (answers below).
// MEDIUM 5: Write a function that returns a value instead of
//           relying on a global.
// HARD 6:   Create a function that "remembers" a counter and
//           increments it each call (mini closure).
//
// ANSWERS for the code above:
// setupConfig()  -> prints: staging, 3000
// console.log(env) -> prints: staging
// outer()        -> prints: 10   (inner logs x)
// The commented-out lines would throw ReferenceError.

// ============================================================
// SECTION 8 - REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:  closures hold test fixtures and retry counters.
// CYPRESS:     custom commands remember config via closures.
// SELENIUM:    page objects hold driver references in closures.
// NODE.JS:     middleware closures capture request config.
// AUTOMATION FRAMEWORKS:  retry logic and rate limiters
//   are almost always implemented with closures.
// ============================================================
