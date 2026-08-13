// ============================================================
// Searching & Checking (String_Searching.js)
// Concept: ASKING QUESTIONS about a string.
//  - Does it contain something?        .includes()
//  - Does it start / end with something? .startsWith() / .endsWith()
//  - WHERE is something?               .indexOf() / .lastIndexOf()
// All of these return a simple answer (true/false or a number).
// ============================================================

let url = "https://staging.vwo.com/api/login?retry=true";

// ------------------------------------------------------------
// 1) includes(substring)  -> true / false
//    "Does the string CONTAIN this piece of text?"
// ------------------------------------------------------------
console.log(url.includes("staging"));     // true   (url has "staging")
console.log(url.includes("production"));  // false  (url has no "production")

// ------------------------------------------------------------
// 2) startsWith(substring)  /  endsWith(substring)
//    "Does it START with X?" / "Does it END with X?"
// ------------------------------------------------------------
console.log(url.startsWith("https"));     // true   (starts with https)
console.log(url.startsWith("http://"));   // false  (it is https://, not http://)
console.log(url.endsWith("true"));        // true   (ends with "true")

// ------------------------------------------------------------
// 3) indexOf(substring) -> position number (or -1 if NOT found)
//    lastIndexOf(substring) -> LAST position (or -1 if NOT found)
// ------------------------------------------------------------
console.log(url.indexOf("a"));            // 12  (first "a" in "staging")
console.log(url.lastIndexOf("a"));        // 28  (last "a" in "retry")
console.log(url.indexOf("nothere"));      // -1  (not found)

// ASCII -> A -> 65 (charCodeAt("A") gives 65)

// ============================================================
// 4) WHY THE -1 MATTERS (the classic bug)
//    indexOf returns -1 when the text is NOT found.
//    Beginners forget this and get confusing results.
// ============================================================
let text = "Login Passed";
console.log(text.indexOf("passed"));      // -1 (case-sensitive! "passed" != "Passed")
console.log(text.indexOf("Passed"));      // 6  (found, capital P)

// Correct way to check "not found":
if (url.indexOf("staging") !== -1) {
  console.log("staging IS in the url");   // this runs
}

// ============================================================
// 5) COMMON BEGINNER MISTAKES
// ============================================================
// MISTAKE 1: Using indexOf as if it returned true/false.
//   Wrong:  if (url.indexOf("staging")) { }   // 12 is truthy -> runs even when found
//   Right:  if (url.indexOf("staging") !== -1) { }  // explicit check
//
// MISTAKE 2: Forgetting case-sensitivity.
//   Wrong:  "Login".includes("login")  // false
//   Right:  "Login".toLowerCase().includes("login")  // true
//
// MISTAKE 3: Confusing indexOf with includes.
//   indexOf  -> gives the POSITION (number)
//   includes -> gives true / false
//
// MISTAKE 4: No console.log (silent expressions print nothing).
//   Wrong:  url.startsWith("https");   // prints nothing
//   Right:  console.log(url.startsWith("https"));  // true

// ============================================================
// 6) BEST PRACTICES
// ============================================================
// - Use includes() when you only need true/false (cleaner than indexOf).
// - Use startsWith()/endsWith() for URL, path, or prefix checks.
// - Normalize case with .toLowerCase() before searching user input.
// - Always compare indexOf against -1 explicitly.
// - In automation, these are the backbone of "did the page load right?"
//   assertions (e.g., expect(url).toContain("staging")).

// ============================================================
// 7) INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: How do you check if a string contains a word?
// A: str.includes("word") -> true/false
//
// Q: What does indexOf return when the text is missing?
// A: -1  (never 0 — 0 means "found at the very first position")
//
// Q: indexOf vs includes — when to use which?
// A: includes for a yes/no question; indexOf when you need the position.
//
// Q: How do you make a case-insensitive search?
// A: str.toLowerCase().includes("word".toLowerCase())

// ============================================================
// 8) PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Does "https://vwo.com" include "vwo"?   -> true
// EASY 2:   Does "Login" start with "Log"?          -> true
// EASY 3:   Does "Login" end with "in"?             -> true
// MEDIUM 4: Find the position of the last "e" in "Welcome". -> 5
// MEDIUM 5: "Hello World".indexOf("o")              -> 4 (first o)
// HARD 6:   Check if a filename ends with ".png" (case-insensitive):
//           "photo.PNG".toLowerCase().endsWith(".png") -> true

// ============================================================
// 9) REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:
//   await expect(page).toHaveURL(/staging/);        // regex, or
//   const u = page.url();
//   expect(u.includes('staging')).toBe(true);
//
// CYPRESS:
//   cy.url().should('include', 'staging');
//   cy.url().should('not.include', 'production');
//
// SELENIUM:
//   driver.getCurrentUrl().contains("login")  // Java
//
// NODE.JS / EXPRESS:
//   if (req.url.startsWith('/api/')) { ... }   // route guard
//   if (filename.endsWith('.log')) { ... }     // file filter
//
// AUTOMATION FRAMEWORKS:
//   Asserting environment URLs, checking redirects, verifying
//   that an API response body contains the expected status.
// ============================================================
