//Searching

let results = ["pass", "fail", "pass", "error", "fail"];

// indexOf — returns first index, or -1 if not found

results.indexOf("fail"); //1
results.indexOf("skip");  // -1

// lastIndexOf — searches from the end
results.lastIndexOf("fail");

// includes — returns boolean
results.includes("error"); // true

// ============================================================
// COMMON BEGINNER MISTAKES (searching arrays)
// ============================================================
// MISTAKE 1: Using indexOf on objects.
//   indexOf finds PRIMITIVES by value, but objects by
//   REFERENCE:  [{id:1}].indexOf({id:1})  -> -1 (different objects!)
//   Right:  use .find() or .findIndex() with a callback:
//           arr.find(item => item.id === 1)
//
// MISTAKE 2: Forgetting that indexOf returns -1 when missing.
//   Wrong:  if (results.indexOf("skip")) { }   // -1 is truthy!
//   Right:  if (results.indexOf("skip") !== -1) { }
//
// MISTAKE 3: Using indexOf when you want true/false.
//   includes() is cleaner for yes/no questions:
//   results.includes("error")  -> true
//
// MISTAKE 4: Case-sensitivity.
//   ["Pass"].includes("pass")  -> false!
//   Right:  normalize first: arr.map(s => s.toLowerCase()).includes(...)

// ============================================================
// BEST PRACTICES
// ============================================================
// - includes() for a yes/no answer.
// - indexOf() when you need the FIRST position.
// - lastIndexOf() when you need the LAST position.
// - find() / findIndex() for objects (callback-based).
// - Compare indexOf results against -1 explicitly.
// - In automation: assert on arrays of test results with
//   expect(results).toContain("pass").

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: indexOf vs includes?
// A: indexOf returns the position (-1 if missing).
//    includes returns true/false.
//
// Q: How do you find an object in an array?
// A: arr.find(item => item.id === 1)  — indexOf can't
//    compare objects by value.
//
// Q: What does lastIndexOf do?
// A: Returns the LAST matching position, searching from
//    the end.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   ["a","b"].indexOf("b")         -> ?
// EASY 2:   ["a","b"].includes("c")        -> ?
// EASY 3:   ["a","b","a"].lastIndexOf("a") -> ?
// MEDIUM 4: Find the object {name:"Bob"} in an array with .find().
// MEDIUM 5: Check membership with includes on a case-
//           normalized array.
// HARD 6:   Write contains(arr, value) that returns true/false
//           without using includes.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   expect(await page.$$eval('li', els =>
//               els.map(e => e.textContent))).toContain("Home");
// CYPRESS:      cy.wrap(list).should("include", "item");
// SELENIUM:     find element by text within a collected list.
// NODE.JS:      check if a user/role/id exists in an array.
// AUTOMATION:   verifying test results, expected values, and
//   API response contents with includes/indexOf.
// ============================================================