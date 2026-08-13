// =============================================================
//  TOPIC: OBJECTS — keys are case-sensitive, JSON, and
//  reference copy (a big deal for SDETs!)
//  What is an object? A box with named compartments (keys)
//  where each compartment holds a value.
//  Syntax: { key: value, key2: value2 }
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved) — comment lines kept intact
// =============================================================

// let a = { status: "pass" };
// console.log(a.status);
// console.log(a["status"]);

// let a1 = { status: 'pass' };
// console.log(a1.status);

// keys are case sensitive.
// let a22 = { status: "pass", Status: "fail" };
// console.log(a22["status"]);
// console.log(a22["Status"]);

// =============================================================
//  SECTION 1 - REFERENCE COPY (IMPORTANT!)
//  `let b = a` does NOT copy the object.
//  It copies the ADDRESS (reference) that points to the SAME object.
//  Change b -> change a too. They are two names, one box.
// =============================================================

let a = { status: "pass" };
let b = a;  //Copy the reference
b.status = "fail";
console.log(a.status);  // "fail" — NOT "pass"! b and a share one object.

// =============================================================
//  SECTION 2 - TWO SEPARATE OBJECTS ARE NEVER ===
//  Even when they look identical, {status:"pass"} and
//  {status:"pass"} are two DIFFERENT boxes in memory.
//  === compares the reference (address), not the contents.
// =============================================================

let c = { status: "pass" };
let d = { status: "pass" };
console.log(c === d);  // false — different addresses, same content.

// =============================================================
//  SECTION 3 - JSON vs JavaScript OBJECT
//  JSON:   keys MUST be in double quotes  -> "name"
//  JS:     quotes optional                 -> name
//  Both work as normal objects in JS. Use JSON.parse()
//  when a string comes from an API!
// =============================================================

const t_json = {
    "name": "pramod",
    "age": 10
};
console.log(t_json);

const t_js = {
    name: "pramod",
    age: 10
};
console.log(t_js);

// =============================================================
//  SECTION 4 - BEGINNER EXAMPLES (build step by step)
// =============================================================

// Example 1: simple object, dot access
let student = { name: "Riya", marks: 85 };
console.log(student.name);        // Riya

// Example 2: bracket access with a variable key
let myKey = "marks";
console.log(student[myKey]);      // 85

// Example 3: add and update
student.subject = "JavaScript";
student.marks = 90;
console.log(student);             // { name: 'Riya', marks: 90, subject: 'JavaScript' }

// =============================================================
//  SECTION 5 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: JSON string <-> object (API!)
let apiJson = '{"status":"pass","code":200}';
let apiObj = JSON.parse(apiJson);          // string -> object
console.log(apiObj.status);                // pass
console.log(JSON.stringify(apiObj));       // object -> JSON string

// Example 5: loop over keys with Object.keys()
let response = { code: 200, status: "pass", time: 12 };
Object.keys(response).forEach(function (key) {
    console.log(key + " = " + response[key]);   // prints each key = value
});

// =============================================================
//  SECTION 6 - ADVANCED EXAMPLE
//  Reference copy vs real copy (the interview trap)
// =============================================================

let original = { count: 1 };
let sameBox = original;        // same box (reference)
let realCopy = { ...original }; // NEW box (spread copy)
sameBox.count = 2;
console.log(original.count);   // 2    (changed! same box)
console.log(realCopy.count);   // 1    (untouched! new box)

// =============================================================
//  BEST PRACTICES
//  * Use const for objects you don't want to reassign.
//  * Prefer dot notation (cleaner) over brackets.
//  * Use brackets only when the key is dynamic/variable.
//  * Remember keys are case-sensitive: status !== Status.
//  * To truly copy: { ...original } (shallow) or JSON.parse(JSON.stringify()).
// =============================================================

// =============================================================
//  COMMON BEGINNER MISTAKES
//  MISTAKE 1: user[key] without quotes when key is literal
//     let obj = {name:"x"};  obj[name]  -> ReferenceError
//     Correct: obj.name  or  obj["name"]
//  MISTAKE 2: thinking b = a copies the object
//     b = a shares the SAME object; change b, a changes too.
//  MISTAKE 3: expecting {x:1} === {x:1} to be true
//     It's false: two different boxes in memory.
// =============================================================

// =============================================================
//  INTERVIEW QUESTIONS
//  Beginner: What is an object? How do you access a property?
//  Answer: An object stores key-value pairs. Access with dot
//  (obj.key) or bracket (obj["key"]).
//  Intermediate: Why is {a:1} === {a:1} false?
//  Answer: === compares references (addresses), not contents.
//  Senior SDET: How do you deep-copy an API response object?
//  Answer: JSON.parse(JSON.stringify(obj)) for JSON-safe data;
//  structuredClone(obj) is the modern option.
// =============================================================

// =============================================================
//  PRACTICE EXERCISES
//  3 EASY:
//    1. Create an object for a test {name:"Login", status:"pass"}
//       and print its status.
//    2. Add a duration property and print the whole object.
//    3. Write an object and prove keys are case-sensitive
//       (status vs Status).
//  2 MEDIUM:
//    4. Parse '{"browser":"chrome"}' with JSON.parse and print browser.
//    5. Copy an object with spread, change the copy, show the
//       original is unchanged.
//  1 HARD:
//    6. Write a function that deep-copies any JSON-safe object
//       and verify the copy is not === to the original.
// =============================================================

// =============================================================
//  MINI QUIZ (answers at the end)
//  1. What does let b = a do for objects?
//     a) copies value  b) copies reference  c) deletes a   -> b
//  2. {x:1} === {x:1} is:  a) true  b) false  c) error     -> b
//  3. Which is valid JSON?  a) {name:"x"}  b) {"name":"x"} c) both -> b
//  4. status === Status ?  a) true  b) false                -> b
//  5. To copy top-level keys:  a) {...a}  b) a === b  c) delete a -> a
// =============================================================

// =============================================================
//  REAL PROJECT USAGE (SDET)
//  * API tests: response.data is an object; check response.status.
//  * Playwright: locator objects, config objects.
//  * Cypress: cy.request().then(res => res.body.status).
//  * Node.js: config files export objects; DB rows come as objects.
//  * Automation frameworks: test data objects, environment config.
// =============================================================

// =============================================================
//  REVISION NOTES (one page)
//  * Object = { key: value } named compartments.
//  * Access: dot obj.key OR bracket obj["key"].
//  * Add/update: obj.key = value.  Delete: delete obj.key.
//  * Keys case-sensitive: status != Status.
//  * Reference: b = a shares the same object; change one, both change.
//  * === on objects compares the ADDRESS, not contents.
//  * JSON keys need double quotes; JSON.parse / JSON.stringify convert.
//  * Copy: {...obj} shallow; structuredClone / JSON trick for deep.
//  * Real use: API responses, configs, test data.
// =============================================================
