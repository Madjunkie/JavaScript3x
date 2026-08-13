// ============================================================
// String_more.js — CASE, TRIM, REPLACE & CONCATENATION
// Concept: changing a string's appearance (uppercase/lowercase,
// trim spaces), swapping text (replace), and gluing strings
// together (concatenation). All return NEW strings.
// ============================================================

let str = "  Hello, World!  ";
console.log(str.toUpperCase());
// Output: "  HELLO, WORLD!  "  (spaces kept, letters shouted)

console.log(str.toLowerCase());
// Output: "  hello, world!  "  (spaces kept, letters whispered)

// ------------------------------------------------------------
// 1) TRIM — cut off whitespace
// ------------------------------------------------------------
console.log(str.trim());
// Output: "Hello, World!"  (spaces cut from BOTH ends)

console.log(str.trimStart());   // cuts spaces from the START
console.log(str.trimEnd());     // cuts spaces from the END
// (These two are not printed above, so you only see trim())

// ------------------------------------------------------------
// 2) REPLACE — swap text
// ------------------------------------------------------------
let msg = "Test: FAIL. Retry: FAIL.";
console.log(msg.replace("FAIL", "PASS"));
// Output: "Test: PASS. Retry: FAIL."  (FIRST match only)

console.log(msg.replaceAll("FAIL", "PASS"));
// Output: "Test: PASS. Retry: PASS."  (EVERY match)

console.log(msg.replace(/FAIL/g, "PASS"));
// Output: "Test: PASS. Retry: PASS."  (regex global = same)

// ------------------------------------------------------------
// 3) CONCATENATION — 3 ways to glue strings
// ------------------------------------------------------------
console.log("Hello" + " " + "World");      // + operator
console.log("Hello".concat(" ", "World")); // .concat() method
console.log(`${"Hello"} ${"World"}`);      // template literal

// All three print: "Hello World"
// Prefer template literals for readability.

// ============================================================
// COMMON BEGINNER MISTAKES (case / trim / replace / concat)
// ============================================================
// MISTAKE 1: Forgetting trim() only cuts EDGES, not inside.
//   " a b ".trim()  -> "a b" (inner space stays)
//
// MISTAKE 2: replace() changes only the FIRST match.
//   "FAIL FAIL".replace("FAIL", "PASS")  -> "PASS FAIL"
//   Right:  replaceAll("FAIL", "PASS")
//
// MISTAKE 3: Forgetting that these return NEW strings.
//   Wrong:  str.trim();  // str is UNCHANGED, result lost!
//   Right:  str = str.trim();
//
// MISTAKE 4: Case-sensitive comparisons without normalizing.
//   "HELLO" === "hello"  -> false!
//   Right:  a.toLowerCase() === b.toLowerCase()
//
// MISTAKE 5: + vs .concat() vs template literal — they all
//   work, but + with a number glues: "5" + 5 -> "55".

// ============================================================
// BEST PRACTICES
// ============================================================
// - Normalize case before comparing user input:
//   input.trim().toLowerCase()
// - Use replaceAll (or /regex/g) for EVERY-match replacement.
// - Prefer template literals over + for readable strings.
// - Always assign the result of string methods.
// - In automation: normalize UI text before asserting:
//   expect(text.trim().toLowerCase()).toBe("login");

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What does trim() do?
// A: Removes whitespace from BOTH ends of a string.
//
// Q: replace vs replaceAll?
// A: replace = first match. replaceAll = every match.
//
// Q: 3 ways to concatenate strings?
// A: + operator, .concat(), template literals (best).
//
// Q: Why is "HELLO" !== "hello"?
// A: === is case-sensitive. Normalize with toLowerCase()
//    before comparing.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   "  hi  ".trim()                  -> "hi"
// EASY 2:   "abc".toUpperCase()              -> "ABC"
// EASY 3:   "a b c".replaceAll(" ", "-")     -> "a-b-c"
// MEDIUM 4: "  Hello  ".trim().toLowerCase() -> "hello"
// MEDIUM 5: Compare "LOGIN" and "login" case-insensitively.
// HARD 6:   Build "Name: John, Age: 30" with a template
//           literal using variables.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   expect((await el.textContent()).trim()).toBe("OK");
// CYPRESS:      cy.get(...).should("have.text", "Login");
// SELENIUM:     getText().trim() before comparing.
// NODE.JS:      sanitize input, build messages.
// AUTOMATION:   trimming and case-normalizing UI/API text is
//   the #1 way to prevent flaky, whitespace-related failures.
// ============================================================
