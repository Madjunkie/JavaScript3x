/**
 * Array — an ordered, indexed collection of values (any type) stored under a single variable. Arrays in JS are
  zero-indexed and dynamic (they grow/shrink automatically).
 */


let fruit = [];
let browsers = ["chrome", "firefox", "webkit"];
console.log(browsers[0]);
console.log(browsers.at(-1));
console.log(browsers.length);
console.log(fruit.length);

// For the Negative indexed, use the at / else it will give undefined
console.log(browsers[-1]); //we will use [] hen we use direct index
console.log(browsers.at(0)); // chrome will displayed in console. when we use at we need to ue () 

//==========================================================
// Arrays methods
//==========================================================

// get the index values:

let a = [10,11,12,12,14]

console.log(a[1]); // output: 11

console.log(a.at(1)); // output: 11

console.log(a.at(-1)); // output: 14 -> checks reverse 

//==========================================================
// types of array creation
//==========================================================
 
//3 ways to create arrays:

  //1.   most common
   
       let arr = [1, 2, 3];
       let empty = [];

  //2. constructor
       
       let arr1 = new Array(1, 2, 3);        // [1, 2, 3]
       let empty1 = new Array(5);            // creates array with 5 empty slots (length = 5)

  //3. Array.of() 
       let arr2 = Array.of(1, 2, 3);         // [1, 2, 3]
       let fromStr = Array.from("hello");   // ['h','e','l','l','o']



                             



