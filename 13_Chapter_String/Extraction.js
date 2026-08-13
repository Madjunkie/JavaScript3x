// ============================================================
// Extracting Substrings
// ============================================================
// Concept: cutting a piece out of a string WITHOUT changing it.
// Strings are immutable -> slice/substring/at return a NEW string.
// ============================================================

// ------------------------------------------------------------
// 1) slice(start, end)  — negative indexes supported
//    end is EXCLUSIVE (stops BEFORE end)
//    slice(start) alone = from start to the end
// ------------------------------------------------------------

let str = "Login_Test_Pass_001";

// (0,4) -> "Login"
console.log(str.slice(0, 5));
// from index 11 to end -> "Pass_001"
console.log(str.slice(11));
// negative: last 3 characters -> "001"
console.log(str.slice(-3));

let testNumber = str.slice(-3);

// ------------------------------------------------------------
// 2) substring(start, end) — NO negatives (treated as 0)
//    swaps arguments if start > end
// ------------------------------------------------------------

console.log(str.substring(6, 10));   // "Test"
console.log(str.substring(10, 6));   // ALSO "Test" (arguments swapped)
console.log(str.substring(-3, 5));   // negative -> 0 -> "Login"

// ------------------------------------------------------------
// 3) at() — single character, supports negatives (ES2022)
// ------------------------------------------------------------

console.log(str.at(0));    // "L"
console.log(str.at(-1));   // "1"
console.log(str.at(11));   // "P"

// ------------------------------------------------------------
// 4) Extra useful extractors
// ------------------------------------------------------------

// Extract from index to end (same as slice, but negatives only for slice)
console.log(str.substr(6, 4));       // "Test"  (deprecated - avoid)

// First / last characters
console.log(str.slice(0, 1));        // "L"
console.log(str.slice(-1));          // "1"

// Splitting into parts -> array of strings (perfect for SDET parsing)
console.log(str.split("_"));         // ["Login","Test","Pass","001"]

// ------------------------------------------------------------
// 5) SDET-style real-world example
// ------------------------------------------------------------

let orderMessage = "Order #4821 shipped";
let orderNumber = orderMessage.slice(7, 11);
console.log(orderNumber);            // "4821" (extract dynamic value)

// Parsing dynamic UI text in automation:
let testResult = "TestCase_Login Passed in 12.4s";
console.log(testResult.slice(0, 17));            // "TestCase_Login"
console.log(testResult.slice(-6));               // "12.4s" -> the time

// ============================================================
// 6) Common Beginner Mistakes
// ============================================================
// MISTAKE 1: Forgetting that end is EXCLUSIVE.
//   Wrong:  "Hello".slice(0, 6) expecting "Hello!" (6 chars)
//   Right:  "Hello".slice(0, 6) -> "Hello"  (stops BEFORE index 6)
//
// MISTAKE 2: Using negatives with substring().
//   Wrong:  "Pass_001".substring(-3) expecting "001"
//   Right:  "Pass_001".slice(-3) -> "001"   (substring turns -3 into 0)
//
// MISTAKE 3: Writing expressions without console.log.
//   Wrong:  str.at(-1);            -> prints NOTHING
//   Right:  console.log(str.at(-1));  -> prints "1"
//
// MISTAKE 4: Forgetting strings are immutable.
//   Wrong:  str.slice(0, 5);  -> str is UNCHANGED, result lost
//   Right:  let first = str.slice(0, 5);  -> save the result

// ============================================================
// 7) Best Practices
// ============================================================
// - Prefer slice() over substring(): consistent negative handling.
// - Use at(-1) for the last character: readable + modern (ES2022).
// - NEVER use substr(): deprecated, may disappear from engines.
// - Always console.log (or assert on) an extraction result.
// - In automation, extract dynamic values into variables
//   (like testNumber) so you can assert on them later.

// ============================================================
// 8) Interview Questions (quick-fire answers)
// ============================================================
// Q: What does "Hello".slice(0, 3) return?
// A: "Hel"  (end is exclusive, so indices 0,1,2)
//
// Q: slice(5, 2) vs substring(5, 2) on "abcdef"?
// A: slice  -> "" (start > end -> empty string)
//    substring -> "cde" (automatically swaps to substring(2, 5))
//
// Q: How do you get the last character of a string?
// A: str.at(-1)  (modern)  or  str.slice(-1)  (classic)
//
// Q: How would an SDET extract "4821" from "Order #4821 shipped"?
// A: message.slice(7, 11) -> "4821", then assert on it in the test.

// ============================================================
// 9) Practice Exercises (try them yourself)
// ============================================================
// EASY 1:   "Automation".slice(0, 4)     -> ?  ("Auto")
// EASY 2:   "Automation".at(-2)          -> ?  ("o")
// EASY 3:   "Automation".slice(4)        -> ?  ("mation")
// MEDIUM 4: Last 4 chars of "Test_12345" -> ?  ("2345" via slice(-4))
// MEDIUM 5: "abcdefgh".substring(6, 2)   -> ?  ("cdef", swapped)
// HARD 6:   Extract "user" from "user:john_doe"
//           -> slice(0, indexOf(":")) or split(":")[0]

// ============================================================
// 10) Real Project Usage (how companies use this)
// ============================================================
// PLAYWRIGHT:  parse dynamic text before asserting
//   const text = await page.textContent('#status');
//   expect(text.slice(-6)).toBe('12.4s');
//
// CYPRESS:  extract an order id from a URL or message
//   cy.contains('Order #4821').then(($el) => {
//     const id = $el.text().slice(7, 11);
//     expect(id).to.eq('4821');
//   });
//
// SELENIUM:  pull last 4 digits of an account number
//   String account = driver.findElement(By.id("acc")).getText();
//   String last4 = account.substring(account.length() - 4);
//
// NODE.JS / EXPRESS:  parse file extensions
//   const ext = filename.slice(filename.lastIndexOf('.') + 1);
//
// AUTOMATION FRAMEWORKS:  extract environment names from URLs
//   const env = url.slice(url.indexOf('.') + 1, url.indexOf('.com'));

