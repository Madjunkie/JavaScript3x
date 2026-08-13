// ============================================================
// Closure_SimpleExample.js — RATE LIMITER (the simplest closure)
// Concept: A function that remembers how many times it has been
// called, and says "yes" up to a limit, then "no".
// ============================================================

function makeRateLimiter(limit) {

    let call = 0;
    function check() {
        call++;
        return call <= limit;
    }
    return check;

}

let limiter = makeRateLimiter(3);
console.log(limiter());
console.log(limiter());
console.log(limiter());
console.log(limiter());

// ============================================================
// SECTION 1 - WHAT IS HAPPENING (step by step)
// ============================================================
// 1. makeRateLimiter(3) runs. `call = 0` (private local).
// 2. check() is created inside — it REMEMBERS `call` (closure).
// 3. The outer function returns check.
// 4. Each limiter() call:
//      call: 0->1  1 <= 3  -> true
//      call: 1->2  2 <= 3  -> true
//      call: 2->3  3 <= 3  -> true
//      call: 3->4  4 <= 3  -> false
//
// EXPECTED OUTPUT:
//   true
//   true
//   true
//   false

// ============================================================
// SECTION 2 - THE THREE MAGIC WORDS: CREATE, REMEMBER, RETURN
// ============================================================
// CREATE   -> a local variable (call)
// REMEMBER -> the inner function keeps it alive
// RETURN   -> the inner function escapes to the outside world
// That's a closure: an inner function + the memory it keeps.

// ============================================================
// SECTION 3 - COMMON BEGINNER MISTAKES
// ============================================================
// MISTAKE 1: Forgetting to return check.
//   Wrong:  function makeRateLimiter(limit) { ... }  // undefined
//   Right:  return check;
//
// MISTAKE 2: Creating a new limiter for every call.
//   Wrong:  makeRateLimiter(3)()  // resets every time!
//   Right:  let limiter = makeRateLimiter(3);  // reuse it
//
// MISTAKE 3: Thinking call lives globally.
//   call is private inside the closure — it cannot be read
//   or reset from outside. That is the whole point.

// ============================================================
// SECTION 4 - BEST PRACTICES
// ============================================================
// - Create the limiter once and reuse it (state persists).
// - Keep the counter private inside the factory.
// - Add reset() if you need to clear the count.
// - This is a perfect 5-line summary of closures for interviews.

// ============================================================
// SECTION 5 - INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is a closure in one sentence?
// A: A function that remembers the variables from where it was
//    created, even after the outer function returns.
//
// Q: Why does this rate limiter work?
// A: `call` lives in closure memory, so each call sees the
//    updated count instead of starting over.
//
// Q: What would happen without the closure (call as global)?
// A: It would work, but the variable would be public — anyone
//    could reset it, breaking the limiter.

// ============================================================
// SECTION 6 - PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Change the limit to 5 and predict the output.
// EASY 2:   Add a reset() that sets call back to 0.
// EASY 3:   Log the call number inside check().
// MEDIUM 4: Make check() also return the remaining count.
// MEDIUM 5: Create two limiters and verify they are independent.
// HARD 6:   Add a time window: allow 3 calls per 10 seconds.

// ============================================================
// SECTION 7 - REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   limit API calls in a test suite.
// CYPRESS:      throttle requests during load testing.
// SELENIUM:     rate-limit WebDriver actions (slow down).
// NODE.JS:      API rate limiting, login attempt limits.
// AUTOMATION:   every "max retries" helper uses this pattern.
// ============================================================
