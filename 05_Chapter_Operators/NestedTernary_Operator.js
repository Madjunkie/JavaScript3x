

// multiple conditions using nested ternary operator
let age = 25;
let category = age < 13 ? "Child" : age < 20 ? "Teenager" : age < 65 ? "Adult" : "Senior";
console.log(`Age: ${age} — Category: ${category}`);

// explain the line
// This line uses nested ternary operators to determine the category based on the age.
// It checks if the age is less than 13, and if so, assigns "Child".
// If not, it checks if the age is less than 20, and if so, assigns "Teenager".
// If not, it checks if the age is less than 65, and if so, assigns "Adult".
// If none of the above conditions are met, it assigns "Senior".


let name = 'madhu';

// if true add karan also
let lastName = 'Turpu';

let name1 = name ==='madhu' ? (lastName) : 'false';

console.log(name1);


// ============================================================
// COMMON BEGINNER MISTAKES (ternary / nested ternary)
// ============================================================
// MISTAKE 1: Nesting too deep — unreadable.
//   a ? b : c ? d : e ? f : g  — hard to read and debug!
//   Truth:  max 2 levels. For more, use if/else if or a
//   lookup object / switch.
//
// MISTAKE 2: Using ternary for side effects.
//   Wrong:  ok ? console.log("y") : console.log("n");
//   Truth:  prefer if/else when you're not assigning.
//
// MISTAKE 3: Forgetting the else branch.
//   Ternary ALWAYS needs both: condition ? true : false.
//   Wrong:  let x = age > 18 ? "adult";   // SyntaxError!
//
// MISTAKE 4: Mixing types in branches.
//   let x = ok ? "yes" : 0;  // "yes" or 0 — confusing type!
//   Truth:  keep both branches the same type.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use ternary ONLY for simple two-way choices.
// - Keep both branches the same type.
// - For 3+ conditions, prefer if/else if, switch, or a
//   lookup object:
//   const CATEGORY = { child: ..., teen: ..., adult: ... }
// - In automation: ternary for pass/fail flags and
//   status strings is common and clean.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is the ternary operator syntax?
// A: condition ? valueIfTrue : valueIfFalse
//
// Q: Can you nest ternaries?
// A: Yes, but keep it to 2 levels max for readability.
//
// Q: Ternary vs if/else?
// A: Ternary = one expression you ASSIGN. if/else =
//    statements, side effects, multiple steps.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   age >= 18 ? "Adult" : "Minor".
// EASY 2:   score >= 80 ? "Pass" : "Fail".
// EASY 3:   responseTime <= sla ? "OK" : "SLOW".
// MEDIUM 4: Nested ternary for Child/Teen/Adult/Senior.
// MEDIUM 5: Rewrite the nested ternary with if/else if.
// HARD 6:   Rewrite it with a lookup object
//           ({child: 0, teen: 13, adult: 20, senior: 65}).

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   const status = passed ? "PASS" : "FAIL";
// CYPRESS:      const visible = exists ? "yes" : "no";
// SELENIUM:     toggle booleans into strings for reports.
// NODE.JS:      config flags, response messages.
// AUTOMATION:   status flags, SLA checks, and report
//   strings — ternary is the shorthand of choice.
// ============================================================
