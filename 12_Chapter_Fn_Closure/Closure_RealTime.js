// ============================================================
// Closure_RealTime.js — REAL-WORLD RETRY TRACKER
// Concept: A closure that REMEMBERS its own counter, even after
// the outer function has finished. Perfect for SDET retry logic.
// ============================================================

function maxRetryTRacker(max) {
    let attempts = 0;
    function tryAgain(testName) {
        attempts++;
        if (attempts > max) {
            return `${testName} exceeded max retries (${max})`;
        }
        return `Attempt ${attempts}/${max} for ${testName}`;
    };
    return tryAgain;
}

let runTCRetry = maxRetryTRacker(3);
console.log(runTCRetry("Login"));
console.log(runTCRetry("Login"));
console.log(runTCRetry("Login"));
console.log(runTCRetry("Login"));

// ============================================================
// SECTION 1 - WHAT IS HAPPENING (step by step)
// ============================================================
// 1. maxRetryTRacker(3) runs.
// 2. Inside it, `attempts = 0` is created (LOCAL variable).
// 3. The inner function tryAgain is created and RETURNED.
// 4. maxRetryTRacker FINISHES... but tryAgain "remembers"
//    the attempts variable. That memory = a CLOSURE.
// 5. Each time we call runTCRetry("Login"):
//       attempts goes 0->1->2->3->4
//       max = 3, so after 3 attempts -> "exceeded max retries"
//
// EXPECTED OUTPUT:
//   Attempt 1/3 for Login
//   Attempt 2/3 for Login
//   Attempt 3/3 for Login
//   Login exceeded max retries (3)

// ============================================================
// SECTION 2 - WHY THIS MATTERS FOR SDET / AUTOMATION
// ============================================================
// In real test frameworks, a test may fail temporarily
// (flaky network, server not ready). We RETRY it a few times.
// This closure keeps the attempt count in a safe, private box
// that only tryAgain can touch.

// ============================================================
// SECTION 3 - COMMON BEGINNER MISTAKES
// ============================================================
// MISTAKE 1: Resetting attempts by declaring it OUTSIDE.
//   Wrong:  let attempts = 0;  // now every function shares it!
//   Right:  keep attempts INSIDE maxRetryTRacker (private).
//
// MISTAKE 2: Forgetting to RETURN tryAgain.
//   Wrong:  function maxRetryTRacker(max) { ... }  // returns undefined
//   Right:  return tryAgain;  // so the caller can use it
//
// MISTAKE 3: Calling the outer function each time.
//   Wrong:  maxRetryTRacker(3)("Login")  // resets to 0 every call!
//   Right:  let tracker = maxRetryTRacker(3);
//           tracker("Login");  // counter persists

// ============================================================
// SECTION 4 - BEST PRACTICES
// ============================================================
// - Create the tracker ONCE, then reuse it (keeps state).
// - Name the outer function clearly (maxRetryTRacker -> a factory).
// - Keep the private counter inside the closure (encapsulation).
// - Use default values / guard conditions for edge cases.

// ============================================================
// SECTION 5 - INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is a closure?
// A: A function that remembers the variables from where it was
//    created, even after the outer function has finished.
//
// Q: Why is the retry counter never reset?
// A: Because attempts lives in the closure's memory, not in
//    the global scope. Only tryAgain can see it.
//
// Q: How would you reset the counter?
// A: Add a reset() function to the closure, or recreate the
//    tracker with maxRetryTRacker(3) again.

// ============================================================
// SECTION 6 - PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Change max to 2 and predict the output.
// EASY 2:   Call runTCRetry with a different test name.
// EASY 3:   Add a reset() method to the closure.
// MEDIUM 4: Modify it to also count SUCCESSFUL attempts.
// MEDIUM 5: Write a rate limiter that allows 5 calls per minute.
// HARD 6:   Make the tracker log the total retries at the end.

// ============================================================
// SECTION 7 - REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   test retries with a max count.
// CYPRESS:      cy.retryable() style flaky-test handling.
// SELENIUM:     WebDriver wait/retry helpers.
// NODE.JS:      API retry logic with backoff.
// AUTOMATION:   every framework's retry mechanism is built on
//   a closure that remembers how many times it has tried.
// ============================================================
