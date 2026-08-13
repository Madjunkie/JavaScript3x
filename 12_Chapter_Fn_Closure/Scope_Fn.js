// ============================================================
// Scope in Functions (Scope_Fn.js)
// Concept: SCOPE — the rules of WHERE variables can be seen.
// Same core lesson as Closure.js, focused on function scope.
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
// (commented so the script runs; uncomment to see the error)

// ============================================================
// SECTION 1 - THE SCOPE MAP (who can see what)
// ============================================================
// GLOBAL SCOPE (the whole file)
//   let env = "staging";
//
// FUNCTION SCOPE (inside setupConfig)
//   let timeout = 3000;
//
// GLOBAL can NOT see timeout.
// FUNCTION CAN see env (global) AND timeout (local).
//
// Visibility: functions look OUTWARD. The outside never
// looks INWARD.

// ============================================================
// SECTION 2 - NESTED FUNCTIONS (the birth of closures)
// ============================================================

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
// SECTION 3 - WHY THIS MATTERS (the closure foundation)
// ============================================================
// inner() can "see" x from outer(). If inner were returned
// and used later, it would still remember x — that memory
// is a CLOSURE. Scope rules are the reason closures exist.

// ============================================================
// SECTION 4 - COMMON BEGINNER MISTAKES
// ============================================================
// MISTAKE 1: Using a local variable outside its function.
//   Wrong:  console.log(timeout);  // ReferenceError
//   Right:  log inside, or return the value out.
//
// MISTAKE 2: Expecting outer to see inner's variables.
//   Wrong:  console.log(y);  // ReferenceError (y is inner's)
//   Right:  return y from inner if outer needs it.
//
// MISTAKE 3: Shadowing — same name, different meaning.
//   let x = 1;  function f() { let x = 2; }
//   Inside f, x is 2. Outside, x is 1. They are two boxes.

// ============================================================
// SECTION 5 - BEST PRACTICES
// ============================================================
// - Minimize globals (name clashes, hard to test).
// - Keep variables local until you truly need them wider.
// - Use let/const (var ignores block scope and is confusing).
// - Pass values as parameters instead of reaching for globals.
// - Understand scope FIRST — closures become easy after it.

// ============================================================
// SECTION 6 - INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is function scope?
// A: Variables declared inside a function are visible only
//    inside that function (and its inner functions).
//
// Q: Can global code see a function's local variable?
// A: No. The variable does not exist outside the function.
//
// Q: Can a nested function see its parent's variables?
// A: Yes — that outward-looking rule is what creates closures.
//
// Q: What is the output of outer() above?
// A: 10 — inner logs outer's x (outer's x is 10, g_x is 10 too).

// ============================================================
// SECTION 7 - PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Log env from inside a NEW function.
// EASY 2:   Create a local variable in setupConfig and log it
//           inside (works) then outside (error).
// EASY 3:   Write outer/inner and have inner log g_x.
// MEDIUM 4: Return a value from a function instead of a global.
// MEDIUM 5: Create a function that returns inner, then call it
//           later — see that it remembers (mini closure).
// HARD 6:   Write a function that counts calls (rate limiter).

// ============================================================
// SECTION 8 - REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   fixtures and hooks keep state via closures.
// CYPRESS:      custom commands capture config via closures.
// SELENIUM:     page objects hide driver state in closures.
// NODE.JS:      Express middleware closures capture settings.
// AUTOMATION:   scope rules make test helpers predictable and
//   prevent variables from leaking between tests.
// ============================================================
