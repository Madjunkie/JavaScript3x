// =============================================================
//  TOPIC: STRINGS  (text in JavaScript)
//  What is a string?  A bunch of characters (letters, numbers,
//  symbols, spaces) tied together in one piece of text.
//  We wrap text in quotes:  '...'   "..."   `...`
// =============================================================

// ---------- YOUR ORIGINAL CODE (preserved) ----------

let url = "https://app.vwo.com";
let status = 'pass';
let message = `Test completed in ${320}ms`;

// Single quotes
let a = 'hello';

// Double quotes
let b = "world";

// Template literals (backticks) — allows expressions & multiline
let name1 = "Alice";
let msg = `Hello, ${name1}! 2 + 2 = ${2 + 2}`;
console.log(msg);

// Multiline
let report = `
  Test: Login
  Status: Pass
  Duration: 320ms
`;

console.log(String(200));
String(true); //  "true"
String(null); // "null"
String([1, 2]); // "[1,2]"

// =============================================================
//  SECTION 1 - THE THREE WAYS TO WRITE A STRING
//  'single'   "double"   `template literal`
//  Single and double quotes are identical. Backticks are special:
//  they can embed expressions with ${...} and span multiple lines.
// =============================================================

let singleQuote = 'I am text';
let doubleQuote = "I am also text";
let templateLiteral = `I can hold ${1 + 1}`; // "I can hold 2"

console.log(singleQuote);   // I am text
console.log(doubleQuote);   // I am also text
console.log(templateLiteral); // I can hold 2

// =============================================================
//  SECTION 2 - TEMPLATE LITERALS (THE ${...} FILL-IN-THE-BLANK)
//  ${variable}  -> JavaScript replaces it with the variable's value
//  ${2 + 2}     -> JavaScript even does the math first!
// =============================================================

let firstName = "Riya";
let lastName = "Sharma";
let fullGreeting = `Hello, ${firstName} ${lastName}!`;
console.log(fullGreeting); // Hello, Riya Sharma!

// =============================================================
//  SECTION 3 - MULTILINE STRINGS
//  Only backticks can hold real line breaks (newlines).
//  With single/double quotes you must use \n (newline escape).
// =============================================================

let multilineBacktick = `
  Line one
  Line two
`;
console.log(multilineBacktick);

let withEscape = "Line one\nLine two"; // \n = newline character
console.log(withEscape);

// =============================================================
//  SECTION 4 - STRING() CONVERSION
//  Turns any value into a string (text).
//  IMPORTANT: "200" (text) is NOT 200 (number).
//  You can do math with 200, but not with "200".
// =============================================================

console.log(String(200));    // "200"
console.log(String(true));   // "true"
console.log(String(null));   // "null"
console.log(String([1, 2])); // "[1,2]"

let num = 42;
let numAsString = String(num);
console.log(numAsString);            // "42"
console.log(typeof numAsString);     // "string"  (proves it is text)

// =============================================================
//  SECTION 5 - ESSENTIAL STRING METHODS (BEGINNER)
//  Method = a tool the string can use, called with a dot:
//  text.method()
// =============================================================

let word = "Hello World";

console.log(word.length);            // 11  (count characters incl. space)
console.log(word[0]);                // H   (first character, index 0)
console.log(word.toUpperCase());     // HELLO WORLD
console.log(word.toLowerCase());     // hello world

// =============================================================
//  SECTION 6 - STRING METHODS (INTERMEDIATE)
//  .includes()  .trim()  .replace()  .split()  .indexOf()
// =============================================================

let testUrl = "https://app.vwo.com/dashboard";

console.log(testUrl.includes("vwo"));    // true  (contains "vwo"?)
console.log(testUrl.includes("google")); // false

let messyInput = "   Login User   ";
console.log(messyInput.trim());          // "Login User" (removes edge spaces)

console.log("pass-pass".replace("pass", "fail")); // "fail-pass"

console.log("a,b,c".split(","));         // ["a", "b", "c"]  (array)

console.log("hello".indexOf("l"));       // 2  (position of first "l")

// =============================================================
//  SECTION 7 - CHAINING METHODS
//  The result of one method becomes the input of the next.
// =============================================================

let email = "  VIP@Example.COM  ";
let cleanEmail = email.trim().toLowerCase();
console.log(cleanEmail); // vip@example.com

// =============================================================
//  SECTION 8 - ADVANCED: BUILDING A TEST REPORT (SDET style)
//  Real automation: generate a report string with template literals
//  and a ternary (passed ? "Pass" : "Fail").
// =============================================================

let testName = "Login Test";
let testDuration = 320;
let passed = true;

let testReport = `
  Test: ${testName}
  Status: ${passed ? "Pass" : "Fail"}
  Duration: ${testDuration}ms
`;
console.log(testReport);

// =============================================================
//  SECTION 9 - COMMON BEGINNER MISTAKES
// =============================================================

// MISTAKE 1: Wrong quotes
// let bad = 'It's a test';   // ERROR! the quote ends the string early
// CORRECT:
let good1 = "It's a test";   // double quotes can hold an apostrophe

// MISTAKE 2: Forgetting the + sign when gluing
// console.log("Hello" "World");  // ERROR: two strings need +
// CORRECT:
console.log("Hello" + " " + "World"); // Hello World

// MISTAKE 3: Math on a string
// console.log("5" + 5);  // "55"  (strings glue, they don't add!)
// CORRECT:
console.log(Number("5") + 5); // 10  (Number() turns text into a number)

// MISTAKE 4: Backticks used without ${} (just a style choice, not a bug)
// MIXING QUOTES is fine; each string just needs matching open/close.

// =============================================================
//  SECTION 10 - BEST PRACTICES
//  * Prefer double quotes for text with apostrophes ("It's").
//  * Use template literals for anything with variables or newlines.
//  * Normalize user input: .trim().toLowerCase() before comparing.
//  * Don't compare "5" (string) to 5 (number) - convert with Number().
//  * Use .includes() instead of .indexOf() >= 0 (cleaner to read).
//  * Strings are IMMUTABLE: methods return a NEW string, they never
//    change the original.
// =============================================================

// =============================================================
//  SECTION 11 - INTERVIEW QUESTIONS
//  Beginner: What is the difference between 'x' and "x"?
//  Answer: None - they are identical. Backticks `x` are different
//  (they allow ${} and multiline).
//  Intermediate: Are strings mutable or immutable?
//  Answer: Immutable - every method returns a new string.
//  Senior SDET: How do you assert an API response string
//  case-insensitively?
//  Answer: Normalize both sides: actual.trim().toLowerCase() and
//  compare with expected.toLowerCase().
// =============================================================

// =============================================================
//  SECTION 12 - PRACTICE EXERCISES
//  3 EASY:
//    1. Print the length of "JavaScript".
//    2. Convert "HELLO" to lowercase and print it.
//    3. Build a greeting with a template literal: "Hi, Alice!".
//  2 MEDIUM:
//    4. Extract the domain from "https://app.vwo.com/dashboard"
//       using .split("/") and print it.
//    5. Write a check that returns true if an email contains "@".
//  1 HARD:
//    6. Write a function normalize(input) that trims, lowercases,
//       and removes extra spaces, then verify with
//       normalize("  VIP@Example.COM  ") === "vip@example.com".
// =============================================================

// =============================================================
//  SECTION 13 - MINI QUIZ (answers at the end)
//  1. "5" + 5 = ?  a) 10  b) "55"  c) error              -> b
//  2. "hello".length = ?  a) 4  b) 5  c) 6               -> b
//  3. Which can span multiple lines?  a) '  b) "  c) `    -> c
//  4. .toUpperCase() on "abc" gives:  a) ABC b) abc c) x  -> a
//  5. Strings are: a) mutable b) immutable c) objects     -> b
// =============================================================

// =============================================================
//  SECTION 14 - REAL PROJECT USAGE (SDET)
//  * Playwright: text assertions, selectors like text="Login".
//  * Cypress: cy.contains("Welcome") matches string content.
//  * Selenium JS: getText() then normalize before comparing.
//  * Node.js: reading env vars, building URLs, parsing CSV.
//  * Automation frameworks: report strings, log messages,
//    test-name generation with template literals.
// =============================================================

// =============================================================
//  SECTION 15 - REVISION NOTES (one page)
//  * String = text in quotes: '...' "..." `...`.
//  * Template literals `...${var}...` allow variables & newlines.
//  * String(200) -> "200"; Number("200") -> 200 (convert!).
//  * Key methods: .length, .toUpperCase(), .toLowerCase(),
//    .trim(), .includes(), .split(), .replace(), .indexOf().
//  * Chain methods: "  X@Y.COM  ".trim().toLowerCase().
//  * Strings are immutable - methods return new strings.
//  * Real use: assertions, selectors, reports, API string checks.
// =============================================================

// =============================================================
//  SECTION 16 - JAVA ↔ JAVASCRIPT COMPARISON
//  Strings exist in both languages, but the APIs differ.
//  These differences are interview favorites for SDET roles
//  because many teams use Java Selenium + JavaScript Playwright.
// =============================================================

// --- Comparison table (JS vs Java) ---
//  Action              JavaScript         Java
//  Length              str.length         str.length()
//  Uppercase           str.toUpperCase()  str.toUpperCase()
//  Contains text       str.includes("x")  str.contains("x")
//  Find position       str.indexOf("x")   str.indexOf("x")
//  Trim spaces         str.trim()         str.trim()
//  Replace             str.replace("a","b") str.replace("a","b")
//  Substring           str.substring(1,3) str.substring(1,3)
//  Split               str.split(",")     str.split(",")
//  Print               console.log(str)   System.out.println(str)
//  Quote style         ' " ` (all valid)  " only (char also ')
//  Type declaration    let str = "x"      String str = "x";
//  Null value          null / undefined   null

// --- JavaScript implementation ---
let jsLen = "hello".length;              // 5  (property, no parens)
console.log(jsLen);

// --- Java implementation (shown as a comment - cannot run in JS) ---
// int jsLen = "hello".length();         // 5  (method, WITH parens)

// --- Similarities ---
//  * toUpperCase(), toLowerCase(), indexOf(), trim(), replace()
//    exist in both and behave the same way.
//  * Both treat strings as objects with methods.
//  * Both are immutable (methods return new strings).

// --- Differences ---
//  * JS: .length is a PROPERTY.  Java: .length() is a METHOD.
//  * JS: .includes("x").  Java: .contains("x").
//  * JS: quotes ' " ` are all valid.  Java: only " (and ' for char).
//  * JS: no type declaration needed.  Java: String str = "x";
//  * JS: template literals `...${x}...`.  Java: String.format() or +.

// --- SDET / automation relevance ---
//  * In Selenium + Java you call .getText() then .trim().
//  * In Playwright + JavaScript you use textContent() then .trim().
//  * Java teams often use .contains() for assertions; JavaScript
//    teams use .includes(). Same idea, different name.
//  * When moving between Java Selenium and JS Playwright code,
//    knowing these method-name differences prevents bugs.

// =============================================================
//  SECTION 17 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: locator text matching uses includes()/match.
//  * Cypress: cy.contains("text") does substring matching.
//  * Selenium JS: element.getText().trim() before asserting.
//  * Node.js: env vars, URL building, CSV parsing all use strings.
//  * API automation: normalize response strings before comparing.
// =============================================================

// =============================================================
//  SECTION 18 - SENIOR SDET CONNECTION
//  Why should a Senior SDET know strings deeply?
//  * Test data is mostly strings: URLs, emails, JSON payloads.
//  * Assertions compare strings; normalization (trim + lowercase)
//    prevents flaky tests.
//  * Dynamic selectors and locators are built from strings.
//  * Logging, reporting, and test names are string generation.
//  * Knowing JS vs Java string APIs lets you switch between
//    Selenium Java and Playwright JS teams without friction.
// =============================================================

// =============================================================
//  SECTION 19 - JAVA ↔ JAVASCRIPT REVISION (quick table)
//  JS                      Java                 Remember
//  str.length              str.length()        JS property vs Java method
//  str.includes("x")       str.contains("x")   Different method name!
//  `Hello ${name}`         "Hello " + name     Template literals (JS only)
//  ' " ` quotes            " only              JS is flexible
//  let str = "x"           String str = "x";   Java is statically typed
// =============================================================
