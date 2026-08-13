// =============================================================
//  TOPIC: CALL BY VALUE vs CALL BY REFERENCE
//  (The #1 SDET interview question about objects!)
//
//  PRIMITIVES (number, string, boolean, null, undefined):
//    copied by VALUE  -> b = a  makes a brand-new separate copy.
//    Change b, a stays safe.
//
//  OBJECTS, ARRAYS, FUNCTIONS (reference types):
//    copied by REFERENCE -> obj2 = obj1  shares the SAME object.
//    Change obj2, obj1 changes too!
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

// Primitive data types - call by value
// Primitive, number, string, boolean, null, undefined
let a = 10;
let b = a;
b = 99;
console.log(a);  // 10
console.log(b);  // 99
a = 90;
console.log(a);  // 90
console.log(b);  // 99


console.log("-----")

// Objects — the reference value is copied, so both variables point to the same object.
// Reference - object, array, function
let obj1 = { val: 10 };
let obj2 = obj1;
obj2.val = 99;
console.log(obj1.val);  // 99

// =============================================================
//  SECTION 1 - WHAT HAPPENED ABOVE, STEP BY STEP
//  Primitive: a=10 -> b=10 (a real copy). b=99 changes only b.
//  a=90 changes only a. a and b are two separate lockers.
//
//  Object: obj2 = obj1 copies the ADDRESS only.
//  obj2.val=99 changes the ONE shared object, so obj1.val is 99.
// =============================================================

// =============================================================
//  SECTION 2 - PROOF WITH A FUNCTION PARAMETER
//  (This is the classic interview trap!)
// =============================================================

function changePrimitive(num) {
    num = 999;            // changes only the copy inside the function
}

function changeObject(thing) {
    thing.val = 777;      // changes the shared object (reference)
}

let myNum = 5;
let myObj = { val: 5 };

changePrimitive(myNum);
changeObject(myObj);

console.log(myNum);       // 5   (primitive passed by value - unchanged)
console.log(myObj.val);   // 777 (object passed by reference - changed!)

// =============================================================
//  SECTION 3 - HOW TO MAKE A REAL COPY OF AN OBJECT
//  Spread operator { ...original } copies the top level.
// =============================================================

let original = { val: 10, nested: { x: 1 } };
let shallowCopy = { ...original };

shallowCopy.val = 999;
console.log(original.val);          // 10  (safe - real copy)

shallowCopy.nested.x = 999;         // nested is STILL shared!
console.log(original.nested.x);     // 999 (shallow copy caveat)

// =============================================================
//  SECTION 4 - BEGINNER EXAMPLES
// =============================================================

// Example 1: primitive stays safe
let num1 = 5;
let num2 = num1;
num2 = 50;
console.log(num1);   // 5  (unchanged - value copy)

// Example 2: string also safe (primitive)
let word1 = "hello";
let word2 = word1;
word2 = "bye";
console.log(word1);  // hello (unchanged - value copy)

// Example 3: array is a reference type
let arr1 = [1, 2, 3];
let arr2 = arr1;
arr2.push(4);
console.log(arr1);   // [ 1, 2, 3, 4 ]  (changed! same array)

// =============================================================
//  SECTION 5 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: functions are reference types too
function sayHello() {
    return "hello";
}
let copyFn = sayHello;
console.log(copyFn());   // hello (same function, still works)

// Example 5: real (shallow) copy with spread, and deep with JSON
let shallow = { ...original };
console.log(shallow === original);          // false (different box)
console.log(shallow.nested === original.nested); // true (nested shared!)

let deepCopy = JSON.parse(JSON.stringify(original));
deepCopy.nested.x = 1;
console.log(original.nested.x);             // 999 (deep copy safe!)

// =============================================================
//  SECTION 6 - ADVANCED EXAMPLE
//  Pure vs impure functions (the SDET angle)
// =============================================================

// Impure: mutates the input (bad for shared test data)
function addScoreImpure(player, points) {
    player.score += points;
    return player;
}

// Pure: returns a NEW object, input untouched (good)
function addScorePure(player, points) {
    return { ...player, score: player.score + points };
}

let rahul = { name: "Rahul", score: 10 };

addScoreImpure(rahul, 5);
console.log(rahul.score);   // 15  (original CHANGED)

let neha = { name: "Neha", score: 10 };
let updated = addScorePure(neha, 5);
console.log(neha.score);    // 10  (original safe)
console.log(updated.score); // 15  (new object)

// =============================================================
//  BEST PRACTICES
//  * Don't mutate shared test data directly; copy first.
//  * Prefer pure functions that return new objects ({ ...input }).
//  * For deep data use structuredClone(obj) or JSON round-trip.
//  * Remember: primitives copy by value; objects/arrays/functions
//    copy by reference.
// =============================================================

// =============================================================
//  COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking b = a copies an object.
//     Correct: { ...a } for a real copy.
//  MISTAKE 2: mutating an array param in a helper function.
//     Correct: return a new array (e.g., [...arr, item]).
//  MISTAKE 3: using shallow copy when nested data is shared.
//     Correct: structuredClone(obj) or JSON.parse(JSON.stringify(obj)).
// =============================================================

// =============================================================
//  INTERVIEW QUESTIONS
//  Beginner: Is a string passed by value or reference?
//  Answer: By value - strings are primitives.
//  Intermediate: Why did my object change after passing it to
//  a function?
//  Answer: Objects are passed by reference; the function mutates
//  the same object.
//  Senior SDET: How do you prevent test data mutation across tests?
//  Answer: Use pure functions, spread/structuredClone, and never
//  mutate shared fixtures directly.
// =============================================================

// =============================================================
//  PRACTICE EXERCISES
//  3 EASY:
//    1. Prove a boolean is copied by value.
//    2. Prove an array is copied by reference (push in one).
//    3. Create a shallow copy of {x:1} and confirm === is false.
//  2 MEDIUM:
//    4. Write a pure function that adds a key to an object
//       WITHOUT changing the original.
//    5. Use JSON round-trip to deep-copy {a:{b:1}} and change
//       the copy's nested value; confirm the original is safe.
//  1 HARD:
//    6. Build a small function that takes an array of user objects
//       and returns a NEW array with one user's age updated,
//       leaving the original array untouched.
// =============================================================

// =============================================================
//  MINI QUIZ (answers at the end)
//  1. let b = a (a is an object): a) copies b) shares c) error -> b
//  2. numbers are: a) value type b) reference type c) neither   -> a
//  3. {...obj} creates: a) shallow copy b) deep copy c) link    -> a
//  4. JSON round-trip gives: a) shallow b) deep c) nothing      -> b
//  5. Pure functions: a) mutate input b) return new c) both     -> b
// =============================================================

// =============================================================
//  REAL PROJECT USAGE (SDET)
//  * Playwright: don't mutate a shared config object in one test.
//  * Cypress: fixtures are objects - copy before editing.
//  * API testing: build request bodies with pure functions.
//  * Node.js: pass objects between modules without side effects.
//  * Automation frameworks: keep shared test data immutable.
// =============================================================

// =============================================================
//  REVISION NOTES (one page)
//  * Primitives (number/string/boolean/null/undefined): by VALUE.
//  * Objects, arrays, functions: by REFERENCE (share).
//  * b = a for objects => same box, both change.
//  * Copy: { ...a } shallow; structuredClone / JSON for deep.
//  * Functions can mutate objects they receive - be careful.
//  * Pure functions return new data; safer for tests.
//  * Real use: fixtures, configs, API request bodies.
// =============================================================
