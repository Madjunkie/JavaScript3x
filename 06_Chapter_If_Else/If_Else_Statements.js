
// basic if else statement
let age = 18;

if(age >= 18){
 console.log("Major. Happily you can marry");
}else{
    console .log('whats your age?');
}



console.log('==============================================================');


// Nested if else
console.log('-'.repeat(50)+ 'Test'+'-'.repeat(50));
let age1 = 17;
const GF = "Riya";

if(age1 >= 18){
    if(GF === "Riya"){
console.log("Major. Happily you can marry Riya");
    }else{
         console.log("wait for age to become 18 plus and mean time be in touch with riya");
    }

}else{
    console .log('I dont think you are major, whats your age?');
}
console.log('-'.repeat(46)+ 'Test End'+'-'.repeat(50));


console.log('==============================================================');


if ('') { console.log('yes'); } else { console.log('no'); }

// ============================================================
// COMMON BEGINNER MISTAKES (if / else)
// ============================================================
// MISTAKE 1: Using = instead of === in a condition.
//   Wrong:  if (age = 18)   // ASSIGNS 18, always truthy!
//   Right:  if (age === 18)
//
// MISTAKE 2: Forgetting that '' and 0 are FALSY.
//   if ('') -> false! if (0) -> false!
//   Truth:  falsy = '', 0, null, undefined, NaN, false.
//   if ([]) -> true (empty array is truthy!)
//
// MISTAKE 3: Too many nested ifs (readability).
//   Wrong:  if (a) { if (b) { if (c) { ... } } }
//   Right:  early returns / guard clauses:
//           if (!a) return;  if (!b) return;  if (c) { ... }
//
// MISTAKE 4: Using == instead of ===.
//   ==  does type conversion:  '5' == 5 -> true!
//   === checks type AND value: '5' === 5 -> false
//   Always prefer ===.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Always use === (strict equality).
// - Put the "happy path" first, handle errors with early
//   returns (guard clauses).
// - Keep nesting shallow (max 2-3 levels).
// - In automation: assert conditions with expect(...).toBe()
//   instead of complex if chains.
// - Use switch for many related comparisons.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: == vs ===?
// A: == converts types ('5' == 5 is true).
//    === requires same type AND value ('5' === 5 is false).
//
// Q: What values are falsy in JavaScript?
// A: false, 0, '', null, undefined, NaN.
//    (Everything else is truthy — including [] and {}!)
//
// Q: Why is if (age = 18) dangerous?
// A: = ASSIGNS. The condition is 18, which is truthy, so the
//    if ALWAYS runs. Use === for comparison.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   if age >= 18 print "adult" else "minor".
// EASY 2:   Check if a number is even with if/else.
// EASY 3:   Check if a string is empty ('' is falsy).
// MEDIUM 4: Nested if: check age AND GF name like the example.
// MEDIUM 5: Rewrite a nested if using early returns.
// HARD 6:   Grade a score: A (>=90), B (>=80), C (>=70),
//           else F — with if/else if.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   if (await page.isVisible(selector)) { ... }
// CYPRESS:      conditional testing with if/else on elements.
// SELENIUM:     if (driver.findElements(...).size() > 0)
// NODE.JS:      route guards, input validation, error handling.
// AUTOMATION:   branching test flows (run test A or B based
//   on environment/config), validating conditions.
// ============================================================