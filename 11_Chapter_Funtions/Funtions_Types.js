
/**
 * 
 * - A function is a **reusable block of code that performs a specific task.** 
   - Instead of repeating logic, **you define it once** and call it whenever needed.

 * 1. Define / Definition a Function.
   2. Calling of Functions


>  **Definition**

function name(param){

   // code which is repeated that you execute.

}
   > **Calling**

name(90); // argument

 * 
 */


/**
 * **There are four types of functions which exist (JS)**

    -  no return type. No arguments 
    - with return type No arguments.
    -  with argument, no return
    -  with arguments and with return 

 */

// ============================================================
// THINK OF A FUNCTION LIKE A ROBOT HELPER.
// You tell it what to do (input), it does the job,
// and sometimes it hands you back an answer (output).
// ============================================================

// ------------------------------------------------------------
// TYPE 1: No return type, No arguments
// The robot does the job, but does NOT take any input
// and does NOT give you back an answer. It just works!
// ------------------------------------------------------------

function sayHello() {
  console.log("Hello! I am a robot helper.");
}

sayHello();
// Output: Hello! I am a robot helper.

// TEACHING: We called sayHello() with empty brackets ( ).
// Empty brackets = the robot took NO input.
// It printed a message but gave us NOTHING back = no return.
// It is like a robot that sings a song but does not bring you anything.

// ------------------------------------------------------------
// TYPE 2: With return type, No arguments
// The robot takes NO input, but it DOES the job
// and hands you back an answer.
// ------------------------------------------------------------

function giveMeFive() {
  return 5;
}

let answer = giveMeFive();
console.log("The robot gave me back:", answer);
// Output: The robot gave me back: 5

// TEACHING: Empty brackets ( ) = no input needed.
// The word "return" = the robot hands the answer back.
// We caught the answer in a box called "answer",
// then printed the box to see what is inside.

// ------------------------------------------------------------
// TYPE 3: With arguments, No return
// The robot TAKES input, does the job,
// but does NOT hand you back an answer.
// ------------------------------------------------------------

function printTwice(word) {
  console.log(word);
  console.log(word);
}

printTwice("Pizza");
// Output:
// Pizza
// Pizza

// TEACHING: We put "Pizza" inside the brackets ( )
// = we gave the robot input. "Pizza" is called an ARGUMENT.
// The robot printed it twice (the job),
// but gave us nothing back = no return.
// It is like a robot that says your name twice but does not give you a toy.

// ------------------------------------------------------------
// TYPE 4: With arguments AND with return
// The robot TAKES input, does the job,
// AND hands you back an answer. The best robot!
// ------------------------------------------------------------

function addNumbers(a, b) {
  let sum = a + b;
  return sum;
}

let total = addNumbers(3, 4);
console.log("3 + 4 =", total);
// Output: 3 + 4 = 7

// TEACHING: We gave the robot two inputs: 3 and 4.
// The robot added them (the job) and used "return"
// to hand back the answer 7.
// We caught the answer in a box called "total".
// It is like a vending machine: you put in coins (input),
// it does its job, and it gives you a snack back (return)!

// ------------------------------------------------------------
// QUICK REMINDER TABLE
// ------------------------------------------------------------
// TYPE                            TAKES INPUT?   GIVES BACK? (return)
// 1. no return, no arguments      No             No
// 2. return, no arguments         No             Yes
// 3. arguments, no return         Yes            No
// 4. arguments AND return         Yes            Yes
// ------------------------------------------------------------


//------------------------------------------------------------
// Example of returning multiple values using an array
//------------------------------------------------------------
function memberDetails() {
  let age = 35;
  const name = 'madhu';

  return [age, name];

}

const [age, name] = memberDetails();

console.log(`Age: ${age}, Name: ${name}`); // Output: Age: 35, Name: madhu

// ============================================================
// COMMON BEGINNER MISTAKES (function types)
// ============================================================
// MISTAKE 1: Expecting a "no return" function to give a value.
//   Wrong:  let x = sayHello();   // x is undefined
//   Truth:  no return -> undefined. Use return for answers.
//
// MISTAKE 2: Forgetting arguments when the function needs them.
//   Wrong:  addNumbers();   // a and b are undefined -> NaN
//   Right:  addNumbers(3, 4);
//
// MISTAKE 3: Thinking arguments and parameters are the same.
//   PARAMETERS = the names in the definition: (a, b)
//   ARGUMENTS  = the values you pass when calling: (3, 4)
//
// MISTAKE 4: Only returning ONE value and not knowing how to
//   return several.  Fix: return an array or object:
//   return [age, name];   or   return { age, name };

// ============================================================
// BEST PRACTICES
// ============================================================
// - Decide upfront: does this function need input? output?
// - Prefer TYPE 4 (arguments + return) for pure logic —
//   it is testable: pass values in, assert on the answer.
// - Use console.log only for side effects, not as an output.
// - Destructure array/object returns: const [a, b] = f();
// - Name functions by their job: addNumbers, getStatus.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: How many types of functions exist in JS?
// A: 4 combinations: with/without arguments x with/without
//    return value. (Plus declaration, expression, arrow —
//    those are WAYS to write them, not types.)
//
// Q: What does a function with no return give you?
// A: undefined.
//
// Q: How do you return multiple values?
// A: Wrap them: return [a, b]  or  return {a, b}, then
//    destructure on the caller side.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Write a no-arg no-return function that logs "Hi".
// EASY 2:   Write a no-arg WITH-return function: giveMePi() -> 3.14.
// EASY 3:   Write an arg no-return function: printWord(w).
// MEDIUM 4: Write an arg + return: isEven(n) -> true/false.
// MEDIUM 5: Return an object {name, age} and destructure it.
// HARD 6:   Write a function that accepts any number of args
//           with rest: total(...nums) -> sum.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   helpers return locators or booleans
//   (isVisible(), getStatus()) — TYPE 4 everywhere.
// CYPRESS:      custom commands return chains to assert on.
// SELENIUM:     getText() / isDisplayed() return values.
// NODE.JS:      utility modules export pure functions.
// AUTOMATION:   test helpers are almost always TYPE 4
//   (arguments + return) so tests can assert on results.
// ============================================================