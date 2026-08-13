

// Intervivew Question: What is the output of the following code snippet?
console.log(5 == "5");      // true (value is same, type is different)  
console.log(5 === "5");     // false (value is same, but type is different)

console.log(2 ** 3); // 2 to the power of 3

console.log('5' + 3); // string + number = 53

console.log('5' - 3); // string - number = 2

console.log(true + true) // true return numner 1 -> 1+1 = 2

console.log(0 || 'hello'); // Because 0 is falsy in JavaScript, so the || operator evaluates and returns the next operand 'hello' (the first truthy value).

// ============================================================
// COMMON BEGINNER MISTAKES (confusing operators)
// ============================================================
// MISTAKE 1: + concatenates when a STRING is involved.
//   '5' + 3 -> "53" (string!) — but 3 + '5' is also "35".
//   Truth:  + is the only operator that joins strings.
//
// MISTAKE 2: Expecting - to concatenate too.
//   '5' - 3 -> 2 (number!) — - always converts to numbers.
//   Truth:  - * / % force numeric conversion; + does NOT.
//
// MISTAKE 3: Thinking true + true is an error.
//   true + true -> 2  (true becomes 1, 1 + 1 = 2!)
//
// MISTAKE 4: Misusing || with 0 and "".
//   0 || "hello" -> "hello" (0 is falsy!)
//   "" || "x"    -> "x" ("" is falsy!)
//   Truth:  || returns the FIRST TRUTHY value, not always
//   the first value. Use ?? if you only want null/undefined
//   fallback: 0 ?? "x" -> 0.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Prefer === to avoid type surprises.
// - Use Number("5") explicitly instead of relying on -.
// - Use ?? (nullish) when 0/"" are VALID values:
//   let qty = input ?? 1;   // keeps 0
//   let qty = input || 1;   // 0 becomes 1 (maybe wrong!)
// - In automation: normalize types from UI/API before
//   comparing (Number(text), String(id)).

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is '5' + 3?  A: "53" (string concatenation).
// Q: What is '5' - 3?  A: 2 (numeric subtraction).
// Q: What is true + true?  A: 2 (booleans become 1/0).
// Q: What is 0 || 'hello'?  A: "hello" (0 is falsy).
// Q: || vs ??  A: || falls back on ALL falsy values
//    (0, "", NaN). ?? falls back ONLY on null/undefined.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Predict: "10" + 5, "10" - 5.
// EASY 2:   Predict: false + 1, true * 3.
// EASY 3:   Predict: "" || "fallback".
// MEDIUM 4: Predict: 0 ?? "fallback" vs 0 || "fallback".
// MEDIUM 5: Use ?? to keep a valid 0 quantity.
// HARD 6:   Write a safe parser: toNumber("42") -> 42,
//           toNumber("abc") -> 0 (with Number() + ||).

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   read text, convert: Number(await el.textContent())
// CYPRESS:      values from DOM are strings — parse before math.
// SELENIUM:     getText() returns strings; convert for asserts.
// NODE.JS:      query params come as strings — parse them.
// AUTOMATION:   type coercion bugs are the #1 source of
//   flaky tests — normalize types explicitly!
// ============================================================