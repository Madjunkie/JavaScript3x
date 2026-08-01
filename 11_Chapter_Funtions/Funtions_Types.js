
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