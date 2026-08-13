// camel case 
let myVariable = 5;

//PascalCase
let MyVariable = 10;

// snake_case
let my_variable = 15;

// kebab-case
// let my-variable = 20; // This is invalid in JavaScript

// hungary notation
let strName = "John";

// ============================================================
// WHAT THIS FILE TEACHES (naming conventions)
// ============================================================
// camelCase  -> myVariable       (JS standard for variables)
// PascalCase -> MyVariable       (classes, components)
// snake_case -> my_variable      (rare in JS; common in Python)
// kebab-case -> my-variable      (INVALID in JS! the "-" is
//                                 the minus operator!)
// Hungarian  -> strName           (type prefix: str = string)
//
// EXPECTED OUTPUT: none from this file (no console.log) —
// but each declaration is VALID except the commented kebab.

// ============================================================
// COMMON BEGINNER MISTAKES (identifiers)
// ============================================================
// MISTAKE 1: Using kebab-case (dashes).
//   Wrong:  let my-variable = 5;  // SyntaxError!
//   Truth:  - is the MINUS operator. Use camelCase instead.
//
// MISTAKE 2: Starting with a number.
//   Wrong:  let 1name = "x";  // SyntaxError!
//   Truth:  identifiers start with a letter, _ , or $.
//
// MISTAKE 3: Using reserved words.
//   Wrong:  let class = 5;  let function = 6;  // SyntaxError!
//   Truth:  keywords are reserved.
//
// MISTAKE 4: Case mistakes.
//   let myVariable = 5;  console.log(myvariable);  // undefined!
//   Truth:  JS is case-sensitive — myVariable != myvariable.
//
// MISTAKE 5: Spaces in names.
//   Wrong:  let my variable = 5;  // SyntaxError!

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use camelCase for variables/functions (JS convention).
// - Use PascalCase for classes.
// - Use UPPER_SNAKE for constants: MAX_RETRIES.
// - Name by MEANING: userCount, not x.
// - Avoid Hungarian notation in modern JS (types change).
// - In automation: loginButton, expectedTitle, testData.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: Why is my-variable invalid in JS?
// A: The dash is the subtraction operator — names cannot
//    contain dashes.
//
// Q: Valid identifier characters?
// A: letters, digits (not first), _ and $.
//
// Q: camelCase vs PascalCase — when?
// A: camelCase = variables/functions. PascalCase = classes.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Create valid camelCase variables for:
//           user name, test count, login status.
// EASY 2:   Create a PascalCase class-like name.
// EASY 3:   Create an UPPER_SNAKE constant.
// MEDIUM 4: Fix the invalid: let 2fast = 5;
// MEDIUM 5: Fix the invalid: let first-name = "A";
// HARD 6:   Predict why let myVar = 1; log(myvar) fails.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   const loginButton = page.locator("#login");
// CYPRESS:      const expectedUrl = "https://...";
// SELENIUM:     WebDriver naming in camelCase.
// NODE.JS:      const http = require("http");
// AUTOMATION:   readable names make test reports and
//   debugging far easier — naming is a senior skill.
// ============================================================

