// =============================================================
//  TOPIC: OBJECTS — access, add, modify properties
//  Two ways to read a value:
//    dot:      user.name
//    brackets: user["name"]   (handy when key is a variable)
//  You can ADD a new key any time:  user.city = "NYC";
//  You can CHANGE a value any time: user.age = 31;
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

const user = {
    name: "John",
    age: 30,
    email: "john@example.com"
};

console.log(user);

// Accessing properties
console.log(user.name);
console.log(user["age"]);

// Adding/modifying properties
user.city = "NYC";
user.age = 31;

console.log(user);

// =============================================================
//  SECTION 1 - DOT vs BRACKET
//  user.name  -> "John"
//  user["name"] -> "John"
//  Bracket wins when the key lives in a VARIABLE:
// =============================================================

let key = "email";
console.log(user[key]);      // john@example.com (key holds the key name)
console.log(user.key);       // undefined  (looks for a key literally called "key"!)

// =============================================================
//  SECTION 2 - ADD MORE PROPERTIES
//  Objects are open boxes: you can add keys whenever you want.
// =============================================================

user.isActive = true;             // add a boolean
user["country"] = "USA";          // bracket also adds
console.log(user.isActive);       // true
console.log(user.country);        // USA

// =============================================================
//  SECTION 3 - MODIFYING AN ARRAY INSIDE AN OBJECT
// =============================================================

user.tags = ["login", "smoke"];
user.tags.push("regression");     // add to the array inside the object
console.log(user.tags);           // [ 'login', 'smoke', 'regression' ]

// =============================================================
//  SECTION 4 - BEGINNER EXAMPLES
// =============================================================

// Example 1: build an object step by step
let config = {};
config.browser = "Chrome";
config.headless = true;
console.log(config);              // { browser: 'Chrome', headless: true }

// Example 2: read with both access styles
let fruit = { name: "Apple", color: "Red" };
console.log(fruit.name);          // Apple
console.log(fruit["color"]);      // Red

// Example 3: update values
let student = { marks: 80, grade: "B" };
student.marks = 92;
student.grade = "A";
console.log(student);             // { marks: 92, grade: 'A' }

// =============================================================
//  SECTION 5 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: dynamic key with a variable
let field = "email";
let testUser = { name: "Riya", email: "riya@test.com" };
console.log(testUser[field]);     // riya@test.com

// Example 5: copy keys from one object to another
let defaults = { browser: "Chrome", timeout: 5000 };
let override = { timeout: 10000 };
let finalConfig = { ...defaults, ...override };
console.log(finalConfig);         // { browser: 'Chrome', timeout: 10000 }

// =============================================================
//  SECTION 6 - ADVANCED EXAMPLE
//  Loop through keys of an object (Object.keys + dynamic bracket)
// =============================================================

let apiResponse = { status: "pass", code: 200, time: 12 };
Object.keys(apiResponse).forEach(function (key) {
    console.log(key + " = " + apiResponse[key]);
});
// status = pass
// code = 200
// time = 12

// =============================================================
//  BEST PRACTICES
//  * Use dot notation for known keys; bracket for dynamic ones.
//  * Use const for the object itself so the variable can't be
//    reassigned (the keys can still change - that's fine).
//  * Check a key exists before reading: key in obj  or  obj?.key
//  * Merge configs with { ...defaults, ...override }.
// =============================================================

// =============================================================
//  COMMON BEGINNER MISTAKES
//  MISTAKE 1: user[age] without quotes -> ReferenceError.
//     Correct: user["age"] or user.age
//  MISTAKE 2: user.key when you mean a dynamic key variable.
//     Correct: user[key]
//  MISTAKE 3: expecting const to freeze the object.
//     const user = {...};  user.name = "x";  is ALLOWED (keys change).
//     Only user = {...} again is forbidden.
// =============================================================

// =============================================================
//  INTERVIEW QUESTIONS
//  Beginner: Two ways to access an object property?
//  Answer: dot (obj.key) and bracket (obj["key"]).
//  Intermediate: When do you NEED bracket notation?
//  Answer: when the key is stored in a variable (obj[key]).
//  Senior SDET: How do you merge test config defaults + overrides?
//  Answer: { ...defaults, ...override } - later keys win.
// =============================================================

// =============================================================
//  PRACTICE EXERCISES
//  3 EASY:
//    1. Create {name, role} and print role via bracket.
//    2. Add an id property and update role.
//    3. Print all keys with Object.keys(...).length.
//  2 MEDIUM:
//    4. Use a variable key to read user.email.
//    5. Merge {browser:"chrome"} with {headless:true}.
//  1 HARD:
//    6. Write a function findKey(obj, key) that returns the value
//       if the key exists, else "missing".
// =============================================================

// =============================================================
//  MINI QUIZ (answers at the end)
//  1. user["age"] reads: a) age b) "age" c) error             -> a
//  2. user.age on {age:30} gives: a) 30 b) undefined c) error -> a
//  3. user[age] (no quotes) causes: a) ReferenceError
//     b) works c) undefined                                  -> a
//  4. const obj = {}; obj.x = 1; is: a) allowed b) error
//     c) undefined                                           -> a
//  5. {...a, ...b} where both have x: a) a.x b) b.x c) both  -> b
// =============================================================

// =============================================================
//  REAL PROJECT USAGE (SDET)
//  * Test data objects: build user objects for login tests.
//  * Playwright config: { ...baseConfig, headless: false }.
//  * Cypress: cy.fixture() returns objects you read with dot.
//  * Selenium JS: capabilities object for browser options.
//  * Node.js: environment config loaded into one object.
// =============================================================

// =============================================================
//  REVISION NOTES (one page)
//  * Read: obj.key or obj["key"].
//  * Add: obj.newKey = value.  Update: obj.key = newValue.
//  * Delete: delete obj.key.
//  * Bracket needed for dynamic keys: obj[variableKey].
//  * Object.keys(obj) gives array of key names.
//  * const protects the variable, not the keys.
//  * Merge configs: { ...defaults, ...override }.
//  * Real use: configs, test data, API responses.
// =============================================================
