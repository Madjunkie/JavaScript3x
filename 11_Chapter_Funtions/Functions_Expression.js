/**
 * **FUNCTION EXPRESSION**
 *
 * A function expression is a function that is stored inside a VARIABLE.
 * Think of it like this: you put your robot helper inside a box,
 * and you write the robot's name on the box.
 * To call it, you use the BOX NAME, not the word "function".
 */

// ------------------------------------------------------------
// EXAMPLE 1: Function expression with NO arguments
// The robot inside the box does not need any input.
// ------------------------------------------------------------

let greet = function () {
  console.log("Hi friend! I live inside a box.");
};

greet();
// Output: Hi friend! I live inside a box.

// TEACHING: Look at the left side: let greet = ...
// "greet" is the BOX NAME (the variable).
// The function has no name - it is an ANONYMOUS function.
// We call it using the box name: greet();
// The box has empty brackets ( ) = no input needed.

// ------------------------------------------------------------
// EXAMPLE 2: Function expression WITH arguments
// The robot inside the box takes input and does its job.
// ------------------------------------------------------------

let sayName = function (name) {
  console.log("My name is " + name + ".");
};

sayName("Mia");
// Output: My name is Mia.

// TEACHING: "name" is the input hole on the box.
// We dropped "Mia" into the box when we called sayName("Mia").
// The robot inside grabbed it and printed a sentence.

// ------------------------------------------------------------
// EXAMPLE 3: Function expression that RETURNS an answer
// The robot inside the box gives you something back.
// ------------------------------------------------------------

let doubleIt = function (number) {
  return number * 2;
};

let result = doubleIt(6);
console.log("Double of 6 is", result);
// Output: Double of 6 is 12

// TEACHING: We gave the box the number 6.
// The robot inside doubled it and used "return"
// to hand back 12. We caught it in a box called "result".

// ------------------------------------------------------------
// EXAMPLE 4: Arrow function expression (the cool short way)
// "=>" looks like an arrow. It is a SHORT way to write
// a function expression.
// ------------------------------------------------------------

let add = (a, b) => a + b;

let sum = add(10, 5);
console.log("10 + 5 =", sum);
// Output: 10 + 5 = 15

// TEACHING: (a, b) is the input, => means "do this",
// a + b is the job. The arrow function AUTOMATICALLY
// returns the answer - no need to write "return".

// ------------------------------------------------------------
// QUICK REMINDER: Function vs Function Expression
// ------------------------------------------------------------
// FUNCTION DECLARATION:
function oldWay() {
  console.log("I am declared with the word function.");
}

// FUNCTION EXPRESSION:
let newWay = function () {
  console.log("I am stored inside a variable.");
};

// Both do the same job! The difference:
// - Function declaration: function name() { }
// - Function expression:  let name = function() { }
// In a function expression, the function has NO name of its own.
// The VARIABLE name is how we call it.
// ------------------------------------------------------------
