


// comparasion operator will always return a boolean value (true or false)


// Strick comparasion operator (===) will check for both value and type

// ---> Examples of strick comparasion operator (===)
console.log('============================(===)==================================');
console.log(5 === 5);        // true // explaination: both value and type are same
console.log(5 === "5");      // false // explaination: value is same but type is different
console.log(true === 1);     // false // explaination: value is different and type is different

// ----> Examples of loose comparasion operator (==)
console.log('===========================(==)==================================');
console.log(5 == 5);        // true // explaination: both value and type are same
console.log(5 == "5");      // true // explaination: value is same, type is different
console.log(5 == 10);       // false // explaination: both value and type are different



// And operator (&&) will return true if both conditions are true, otherwise it will return false
console.log('============================(&&)==================================');
console.log(5 > 3 && 5 < 10);  // true // explaination: both conditions are true
console.log(5 > 3 && 5 > 10);  // false // explaination: first condition is true but second condition is false



// OR operator (||) will return true if any one of the conditions is true, otherwise it will return false
console.log('============================(||)==================================');
console.log(5 > 3 || 5 < 10); // true // explaination: first condition is true and second condition is also true
console.log(5 < 3 || 5 > 10); // false // explaination: both conditions are false


// ============================================================
// COMMON BEGINNER MISTAKES (comparison)
// ============================================================
// MISTAKE 1: Using == instead of ===.
//   Wrong:  5 == "5"  -> true (type conversion!)
//   Right:  5 === "5" -> false (strict)
//   Always prefer === in real code.
//
// MISTAKE 2: Using = instead of ==/=== in conditions.
//   if (x = 5)  -> assigns 5, ALWAYS truthy!
//   Right:  if (x === 5)
//
// MISTAKE 3: Confusing && with ||.
//   && needs ALL true. || needs AT LEAST ONE true.
//
// MISTAKE 4: Comparing objects with ==/===.
//   {a:1} === {a:1} -> false! (different references)
//   Truth:  objects compare by REFERENCE, not contents.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use === and !== exclusively (strict equality).
// - For booleans: if (isReady) not if (isReady === true).
// - Short-circuit with && / || for defaults:
//   let name = input || "default";
// - In automation: assert with expect(...).toBe() /
//   .toEqual() instead of raw ==.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: == vs ===?
// A: == converts types; === requires same type AND value.
//
// Q: What is the result of 5 == "5" and 5 === "5"?
// A: true, then false.
//
// Q: Why are two equal-looking objects not ===?
// A: Objects are compared by reference (memory address),
//    not by content.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Compare 5 and "5" with == and ===.
// EASY 2:   Use && and || with true/false combinations.
// EASY 3:   Check age >= 18 and < 65 (adult range).
// MEDIUM 4: Predict: 0 == false, 0 === false.
// MEDIUM 5: Use || for a default value: "" || "guest".
// HARD 6:   Write a function isAdult(age) using >= and <.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   expect(status).toBe("pass");
// CYPRESS:      cy.get(...).should("have.value", "10");
// SELENIUM:     assertTrue(element.isDisplayed());
// NODE.JS:      validation: if (age >= 18 && age < 65)
// AUTOMATION:   every assertion is a comparison operator
//   underneath — strict equality prevents type bugs.
// ============================================================

