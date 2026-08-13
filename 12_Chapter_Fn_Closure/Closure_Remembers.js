// ============================================================
// Closure_Remembers.js — A COUNTER THAT REMEMBERS
// Concept: A closure that keeps private state (count) safe,
// and exposes small functions (increment/decrement/get) to
// change and read it. This is called ENCAPSULATION.
// ============================================================

function makeCounter(start = 0) {
    let count = start; 
    return {
        increment(){ count++;},
        decrement() { count--; },
        get() { return count; }
    };
}

let counter = makeCounter(0);
counter.increment();
counter.increment();
counter.increment();
console.log(counter.get());
counter.decrement();
console.log(counter.get());

// increment();  // (this would fail — increment is not global)

// ============================================================
// SECTION 1 - WHAT IS HAPPENING (step by step)
// ============================================================
// 1. makeCounter(0) runs. count = 0 (private local).
// 2. It returns an OBJECT with 3 methods:
//      increment() { count++; }
//      decrement() { count--; }
//      get()       { return count; }
// 3. Those methods form a CLOSURE — they remember `count`.
// 4. counter.increment() x3 -> count = 3
//    console.log(counter.get())  -> prints 3
// 5. counter.decrement()        -> count = 2
//    console.log(counter.get())  -> prints 2
//
// EXPECTED OUTPUT:
//   3
//   2

// ============================================================
// SECTION 2 - WHY THE PRIVATE `count` IS SAFE
// ============================================================
// count is LOCAL to makeCounter. Nobody outside can touch it:
//   counter.count        // undefined (it's hidden!)
//   count                // ReferenceError
// Only increment/decrement/get (the closure) can see it.
// This is the "private variable" pattern used everywhere.

// ============================================================
// SECTION 3 - COMMON BEGINNER MISTAKES
// ============================================================
// MISTAKE 1: Trying to access count directly.
//   Wrong:  counter.count   // undefined
//   Right:  counter.get()   // use the getter
//
// MISTAKE 2: Forgetting the parentheses on methods.
//   Wrong:  counter.increment;  // does nothing (no call!)
//   Right:  counter.increment();
//
// MISTAKE 3: Two counters sharing state.
//   Wrong:  let a = makeCounter(0); let b = a;  // same closure
//   Right:  let b = makeCounter(0);             // separate state

// ============================================================
// SECTION 4 - BEST PRACTICES
// ============================================================
// - Use closures to hide state that should not be public.
// - Expose ONLY the methods you want callers to use.
// - Use default parameters (start = 0) for flexible factories.
// - Keep names descriptive (increment, decrement, get).
// - This is the same pattern used in SDKs, drivers, and frameworks.

// ============================================================
// SECTION 5 - INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: How does this counter remember its value?
// A: The returned methods close over `count`, so it lives in
//    closure memory even after makeCounter returns.
//
// Q: Why is `counter.count` undefined?
// A: count is a private local variable — it was never returned.
//
// Q: How do you create two independent counters?
// A: Call makeCounter() twice: let c1 = makeCounter(0);
//    let c2 = makeCounter(10);  // each has its own count.

// ============================================================
// SECTION 6 - PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Start the counter at 5 and predict the output.
// EASY 2:   Add a reset() method that sets count back to start.
// EASY 3:   Call increment() ten times, then get().
// MEDIUM 4: Add a double() method (multiplies count by 2).
// MEDIUM 5: Make a second counter and verify they are independent.
// HARD 6:   Add a limit: increment() stops at a max value.

// ============================================================
// SECTION 7 - REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   test-run counters, request IDs.
// CYPRESS:      session and token managers that hide secrets.
// SELENIUM:     WebDriver instances wrapped in private state.
// NODE.JS:      connection pools, API rate limiters.
// AUTOMATION:   any "manager" object (TestManager, DriverManager)
//   is often built with this exact closure pattern.
// ============================================================
