let s = "Hi, ";
console.log(typeof s);
s += "Dev";
console.log(s);

console.log("Hello" + "World");
console.log("HELLO", "Prrammod");
console.log(1, 2, 3, 4, "Hello", true);

// ============================================================
// COMMON BEGINNER MISTAKES (string operator)
// ============================================================
// MISTAKE 1: + vs , in console.log.
//   console.log("Hello" + "World") -> "HelloWorld" (ONE string)
//   console.log("HELLO", "Prrammod") -> "HELLO Prrammod"
//   (COMMA = separate arguments, printed with a space!)
//   Truth:  + joins into one string; , passes many values.
//
// MISTAKE 2: + with a number glues strings.
//   "5" + 3 -> "53" (string!), but 5 + 3 -> 8 (number).
//   Truth:  if ANY operand is a string, + concatenates.
//
// MISTAKE 3: Forgetting += is concatenation for strings.
//   s += "Dev"  is  s = s + "Dev"  (joins, not adds).
//
// MISTAKE 4: Using + instead of template literals.
//   "Hi " + name + "!"  vs  `Hi ${name}!`
//   Truth:  template literals are cleaner and faster to read.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Prefer template literals: `Hello ${name}`.
// - Use console.log with commas for readable multi-value
//   output; use + only when you want ONE joined string.
// - Convert numbers with String() or Number() explicitly.
// - In automation: build expected strings with template
//   literals, then compare with actual UI text.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is the string concatenation operator?
// A: + (and += for append). Any string operand makes
//    + concatenate.
//
// Q: "5" + 3 vs 5 + 3?
// A: "53" (string) vs 8 (number).
//
// Q: console.log("a" + "b") vs console.log("a", "b")?
// A: "ab" (joined) vs "a b" (two args, space-separated).

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Join "Hello" and "World" with +.
// EASY 2:   Log 3 values with commas (spaces appear).
// EASY 3:   s = "Hi"; s += " Dev"; log s.
// MEDIUM 4: Build `Name: ${name}, Age: ${age}` with a literal.
// MEDIUM 5: Predict "5" + 5 + 5 (hint: left to right -> "555").
// HARD 6:   Build a report string with += in a loop.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   assert(await el.textContent()).toContain("Passed");
// CYPRESS:      cy.contains(`Welcome, ${user}`);
// SELENIUM:     expected = "User: " + name;  getText() == expected.
// NODE.JS:      building messages, log lines, query strings.
// AUTOMATION:   expected-value strings and report lines
//   are built with concatenation/template literals daily.
// ============================================================