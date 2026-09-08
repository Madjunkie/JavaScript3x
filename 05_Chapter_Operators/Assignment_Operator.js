// ======================
// ASSIGNMENT OPERATORS
// ======================

// SIMPLE ASSIGNMENT
let a = 10;
console.log("=  :", a); // 10

// ARITHMETIC ASSIGNMENT
a += 5;   // a = a + 5
console.log("+= :", a); // 15

a -= 3;   // a = a - 3
console.log("-= :", a); // 12

a *= 2;   // a = a * 2
console.log("*= :", a); // 24

a /= 4;   // a = a / 4
console.log("/= :", a); // 6

a %= 4;   // a = a % 4
console.log("%= :", a); // 2

a **= 3;  // a = a ** 3
console.log("**=:", a); // 8

//  Assignment Operators

let x = 10;
x = "Madhu"; // x is now a string
console.log(x);


let x1 = 10;
x1 += 5; //  x1 = x1 + 5;
console.log(x1);
x1 -= 3; // x1 = x1-3;
console.log(x1);

x *= 2;        // x = x * 2 → 24
x /= 4;        // x = x / 4 → 6
x %= 4; 

// ============================================================
// COMMON BEGINNER MISTAKES (assignment)
// ============================================================
// MISTAKE 1: Using = instead of ==/=== in conditions.
//   if (x = 10)  -> ASSIGNS 10, always truthy!
//   Right:  if (x === 10)
//
// MISTAKE 2: Reassigning a const.
//   const a = 5;  a = 6;  // TypeError!
//   Truth:  const boxes cannot be replaced; let can.
//
// MISTAKE 3: Wrong compound operator direction.
//   x += 5 means x = x + 5 (adds 5), NOT x = 5!
//
// MISTAKE 4: Assigning a different TYPE to a variable.
//   let x = 10;  x = "text";  // allowed but confusing!
//   Truth:  JS variables are not type-locked; keep types
//   consistent for readable code.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use compound operators (+=, -=, *=, /=) — shorter and
//   clearer than x = x + 5.
// - Default to const; use let only when reassigning.
// - Keep one type per variable (don't flip string/number).
// - In automation: use += to accumulate counters (passed++,
//   totalTime += duration).

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What does x += 5 do?
// A: Adds 5 to x: x = x + 5.
//
// Q: = vs == vs ===?
// A: = assigns. == compares with type conversion.
//    === compares type AND value (always prefer).
//
// Q: Can you reassign a const?  A: No — TypeError.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   let n = 10; n += 5;  -> ?
// EASY 2:   n -= 3;  -> ?
// EASY 3:   n *= 2;  -> ?
// MEDIUM 4: Predict the full chain: 10 += 5 -= 3 *= 2 /= 4.
// MEDIUM 5: Accumulate 3 test durations with +=.
// HARD 6:   Count passes and failures with ++ / += in a loop.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   totalTime += await page.evaluate(...);
// CYPRESS:      count = 0; count += 1 per matched element.
// SELENIUM:     accumulate durations, retry counters.
// NODE.JS:      score tracking, request counters, totals.
// AUTOMATION:   counters and totals in test reports are
//   built with compound assignment operators.
// ============================================================