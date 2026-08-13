let responseTime = 850;  // ms
let sla = 1000;          // ms
let slaStatus = responseTime <= sla ? "Within SLA ✅" : "SLA breached ❌";
console.log(`Response: ${responseTime}ms — ${slaStatus}`);
// Template Literal
console.log(`What is the SLA time ? - ${sla}`);

// ============================================================
// COMMON BEGINNER MISTAKES (template literals)
// ============================================================
// MISTAKE 1: Using the WRONG quote — ' or " instead of `.
//   'Hello ${name}'  -> prints literally: Hello ${name}
//   Truth:  ONLY backticks ` enable ${} interpolation.
//
// MISTAKE 2: Forgetting to close the backtick.
//   Multi-line strings need a closing ` on its own.
//
// MISTAKE 3: Using + when ${} is cleaner.
//   "SLA: " + sla + "ms"  vs  `SLA: ${sla}ms`
//   Truth:  template literals handle spaces and types
//   automatically.
//
// MISTAKE 4: Putting expressions inside ${} wrong.
//   ${slaStatus} works; ${if (x)} does NOT — only
//   EXPRESSIONS go inside, not statements.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use backticks for ANY string with variables.
// - ${...} can hold expressions: ${a + b}, ${x ? "y" : "n"}.
// - Use template literals for multiline strings (reports).
// - In automation: build expected messages with templates:
//   expect(msg).toBe(`Response: ${rt}ms — ${status}`);

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is a template literal?
// A: A string in backticks ` that can embed values with
//    ${expression}.
//
// Q: How do you embed a variable in a template literal?
// A: `Hello ${name}`  — name's value is inserted.
//
// Q: What is the output of 'x = ${1 + 1}' (single quotes)?
// A: Literally "x = ${1 + 1}" — no interpolation with
//    single quotes!

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   `Hello ${"world"}`  -> ?
// EASY 2:   `2 + 2 = ${2 + 2}`  -> ?
// EASY 3:   Multiline report with backticks.
// MEDIUM 4: Build a URL: `https://${env}.vwo.com`.
// MEDIUM 5: Nested template: `${`a${"b"}c`}`  -> "abc".
// HARD 6:   Build a full test report string with 5 values.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   selectors: page.locator(`button:has-text("${name}")`)
// CYPRESS:      URLs: `https://${env}.example.com/login`
// SELENIUM:     dynamic CSS/XPath strings for elements.
// NODE.JS:      SQL/log strings, error messages, file paths.
// AUTOMATION:   dynamic selectors, expected messages, and
//   report strings — template literals everywhere.
// ============================================================