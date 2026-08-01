

// normal
function validateStatusCode(status) {
    if (status >= 200 && status <= 300) {
        console.log("Request is fine!")
    }
}

// Function as Expression
const validateStatusCode_Exp = function (status) {
    if (status >= 200 && status <= 300) {
        console.log("Request is fine!")
    }
}

// Arrow Fn
const validateStatusCode_Arrow = (status) => {
    if (status >= 200 && status <= 300) {
        console.log("Request is fine!");
    }
}

validateStatusCode(200);
validateStatusCode_Exp(200);
validateStatusCode_Arrow(200);

// ============================================================
// EXPLANATION OF THE THREE FUNCTIONS ABOVE
// ============================================================
// They are all the SAME robot, written THREE different ways!
// The robot checks a status number. If the number is
// between 200 and 300, the robot shouts "Request is fine!"
//
// 1. NORMAL function  -> function robotName() { }
//    The classic way. We say the word "function" first.
//
// 2. EXPRESSION       -> const robotName = function() { }
//    The robot is stored inside a variable (a box).
//
// 3. ARROW function   -> const robotName = (status) => { }
//    The shortest way. "=>" looks like an ARROW pointing
//    to the job. We REMOVED the word "function".
//
// All three do EXACTLY the same thing. JavaScript just
// gives us three ways to write it - like writing "Hi",
// "Hello", and "Hey". Same greeting, different words!

// ============================================================
// WHERE DO WE ACTUALLY USE ARROW FUNCTIONS? -> WITH ARRAYS!
// ============================================================
// Imagine a classroom list of kids. We often need to do
// something with EVERY kid on the list:
//   - forEach : visit every kid one by one
//   - map     : give every kid a new thing
//   - filter  : keep only kids who match a rule
//
// Arrow functions are PERFECT here because they are short.
// We can write the whole helper in ONE line!

// ------------------------------------------------------------
// EXAMPLE 1: forEach - visit every kid in the list
// ------------------------------------------------------------
let kids = ["Mia", "Leo", "Zoe"];

kids.forEach((kid) => {
  console.log("Hello " + kid + "!");
});
// Output:
// Hello Mia!
// Hello Leo!
// Hello Zoe!

// TEACHING: forEach means "go to each kid one by one".
// (kid) is the input - the name of the kid we are visiting.
// => means "do this job": print "Hello" + the kid's name.

// ------------------------------------------------------------
// EXAMPLE 2: map - give every kid a new thing (make a new list)
// ------------------------------------------------------------
let scores = [2, 4, 6];

let doubledScores = scores.map((score) => score * 2);

console.log("Doubled scores:", doubledScores);
// Output: Doubled scores: [ 4, 8, 12 ]

// TEACHING: map makes a NEW list with the same number of items.
// Every item gets changed by the job: score * 2.
// The arrow function AUTOMATICALLY returns the new value,
// so we don't even need to write "return"!

// ------------------------------------------------------------
// EXAMPLE 3: filter - keep only kids who match a rule
// ------------------------------------------------------------
let heights = [130, 145, 120, 150];

let tallKids = heights.filter((height) => height >= 140);

console.log("Kids who are 140cm or taller:", tallKids);
// Output: Kids who are 140cm or taller: [ 145, 150 ]

// TEACHING: filter checks EVERY item against a rule.
// The rule here: height >= 140.
// If the rule is true, the kid stays in the new list.
// If the rule is false, the kid is left out.
// Only 145 and 150 were tall enough!

// ------------------------------------------------------------
// WHY IS THE ARROW "=>" EASY TO REMEMBER?
// ------------------------------------------------------------
// kids.forEach((kid) => {
//             ^^^^^^^    ^
//             INPUT    ARROW -> JOB
//
// Read it like a sentence:
// "FOR EACH kid, (arrow points to the job) do this thing."
// The arrow is just a pointer: "for each kid -> say hello!"
// ------------------------------------------------------------