// either this or that

let age = 20;

let result = (age >= 18) ? "Adult" : "Minor";

console.log(result); // Output: Adult

// condition ? true : false

// write the examples below
let score = 85;
let grade = (score >= 80) ? "Pass" : "Fail";
console.log(grade); // Output: Pass


// ============================================================
// COMMON BEGINNER MISTAKES (ternary)
// ============================================================
// MISTAKE 1: Using = instead of === in the condition.
//   Wrong:  (age = 18) ? ...   // assigns, always truthy!
//   Right:  (age === 18) ? ...
//
// MISTAKE 2: Forgetting the FALSE branch.
//   condition ? "yes"   // SyntaxError! needs : value
//   Right:  condition ? "yes" : "no"
//
// MISTAKE 3: Nesting too deep (unreadable).
//   a ? b : c ? d : e  — keep to 2 levels max.
//
// MISTAKE 4: Using ternary when if/else is clearer.
//   If a branch has MULTIPLE statements, use if/else.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use ternary for simple two-way assignments.
// - Parenthesize the condition for clarity: (age >= 18).
// - Keep both branches the same type.
// - In automation: status flags are the classic use:
//   const result = passed ? "PASS" : "FAIL";

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: Ternary syntax?  A: condition ? trueValue : falseValue
// Q: What does (age >= 18) ? "Adult" : "Minor" return for 20?
//    A: "Adult".
// Q: Ternary vs if/else?  A: ternary = expression you assign;
//    if/else = statements with any complexity.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   (10 > 5) ? "big" : "small"      -> "big"
// EASY 2:   ("a" === "b") ? 1 : 2           -> 2
// EASY 3:   (5 % 2 === 0) ? "even" : "odd"  -> "odd"
// MEDIUM 4: Nested: score >= 90 ? "A" : score >= 80 ? "B" : "C".
// MEDIUM 5: Rewrite a ternary as if/else.
// HARD 6:   Use a ternary inside a template literal:
//           `${passed ? "PASS" : "FAIL"} - ${testName}`

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   const expected = await isVisible ? "shown" : "hidden";
// CYPRESS:      cy.get(...).should("have.text", ok ? "Yes" : "No");
// SELENIUM:     test result strings: pass ? "PASS" : "FAIL".
// NODE.JS:      validation messages, config switches.
// AUTOMATION:   pass/fail flags and dynamic expected
//   values — the ternary operator is everywhere in tests.
// ============================================================

