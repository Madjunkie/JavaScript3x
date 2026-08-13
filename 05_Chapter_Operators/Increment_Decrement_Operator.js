

// Start value
let a = 10;

// We'll break the expression into explicit steps to show how the
// pre-increment (++a) and post-increment (a++) evaluate internally.

// Step 1: pre-increment (++a) - increments `a` first, then yields the incremented value.
// Equivalent internal behavior:
// a = a + 1; // a becomes 11
// value1 = a; // value1 is 11
a = a + 1;
const value1 = a; // value1 === 11

// Step 2: middle `a` in the expression uses the current value of `a` (after pre-increment)
const value2 = a; // value2 === 11

// Step 3: post-increment (a++) - yields the current value, then increments `a`.
// Equivalent internal behavior:
// value3 = a; // value3 is 11
// a = a + 1; // a becomes 12
const value3 = a;
a = a + 1;

// Now compute the sum as the original expression would: ++a + a + a++
const result = value1 + value2 + value3; // 11 + 11 + 11 === 33


console.log('value1 (from ++a):', value1);
console.log('value2 (middle a):', value2);
console.log('value3 (from a++ before increment):', value3);
console.log('final a after expression:', a);
console.log('result of expression:', result);

// Question 1

let b = 1;
const resultB = b++ + ++b;
console.log(resultB, b);

// Question 2

    let a2 = 100;

console.log(a2++ + ++a2 +a2++ + ++a2);

console.log(a2);

// Question 3

let k = 37;

console.log(--k + k--);

console.log(k);

// Question 4
let a3 = 5; 
let b2 = a3-- - --a3; 
console.log(b2, a3);

// Question 5
let i = 1; 

let r = i++ > 1 ? i++ : ++i; 
console.log(r, i);     



// ============================================================
// COMMON BEGINNER MISTAKES (increment / decrement)
// ============================================================
// MISTAKE 1: Confusing postfix with prefix.
//   x++  -> returns OLD value, THEN increments (value = x; x++)
//   ++x  -> increments first, THEN returns (x++; value = x)
//   Same variable, different timing!
//
// MISTAKE 2: Using ++ inside complex expressions.
//   ++a + a + a++ is a classic trap (see above — result 33).
//   Truth:  readable code does NOT do this. Split into steps.
//
// MISTAKE 3: Forgetting that a-- also has the same rule.
//   a-- returns old value then decrements.
//   --a decrements then returns.
//
// MISTAKE 4: Using x++ when the value is discarded.
//   for (let i = 0; i < 5; i++)  — i++ here is fine (value
//   is unused). But if you NEED the value, know the rule.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use x++ / x-- standalone (own line) — simplest and safe.
// - NEVER mix ++ into larger expressions (interview trap).
// - Use ++x / --x when you need the NEW value immediately.
// - In automation: passCount++ in a loop is the classic
//   counter pattern.
// - The expression ++a + a + a++ = 33 above is NOT a JS
//   bug — it is operator order + evaluation order. Avoid
//   writing it, but know why it gives 33.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: Difference between x++ and ++x?
// A: x++ returns the OLD value then increments.
//    ++x increments then returns the NEW value.
//
// Q: let a = 5; console.log(a++); console.log(a);
// A: prints 5, then 6.
//
// Q: let b = 1; b++ + ++b?  (from Question 1 above)
// A: 1 + 3 = 4, and b ends at 3.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   let a = 3; console.log(a++); -> 3, a is 4.
// EASY 2:   let b = 3; console.log(++b); -> 4.
// EASY 3:   Count 1..5 with i++ in a loop.
// MEDIUM 4: Predict: let k = 37; --k + k--; (Question 3)
//           -> 36 + 36 = 72, k is 35.
// MEDIUM 5: Predict: let a = 5; a-- - --a; (Question 4)
//           -> 5 - 3 = 2, a is 3.
// HARD 6:   Predict Question 5: let i = 1;
//           i++ > 1 ? i++ : ++i  -> 1 > 1 is false -> ++i -> i=3,
//           so r = 3, i = 3.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   retry counters: attempts++ in loops.
// CYPRESS:      count elements matched: count++.
// SELENIUM:     retry logic with max attempts.
// NODE.JS:      pagination counters, request IDs.
// AUTOMATION:   counters in retries, loops, and test
//   result tallies — always used standalone (never inside
//   complex expressions).
// ============================================================


