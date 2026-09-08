// EASY 1:   Compare 5 and "5" with == and ===.
let num = 5;
let strNum = "5";
console.log(num == strNum); // true (type conversion)
console.log(num === strNum); // false (strict comparison) num is a number and strNum is a string, so they are not strictly equal.

// EASY 2:   Use && and || with true/false combinations.
 let isTrue = true;
 let isFalse = false;
if(isTrue && isFalse) {
    console.log("Both values are truthy.");
} else if (isTrue || isFalse) {
    console.log("At least one value is truthy.");
}
// EASY 3:   Check age >= 18 and < 65 (adult range).

let age = 31;

if(age >= 18 && age < 65) {
    console.log("The person is an adult.");
}else {
    console.log("The person is not an adult.");
}
// MEDIUM 4: Predict: 0 == false, 0 === false.

let predecition = 0;

let bool = false;

let typeOfPredecition = typeof predecition;
let typeOfBool = typeof bool;

if(predecition == bool) { // loose comparison
    console.log('type of predecition is: ' + typeOfPredecition);
    console.log('type of bool is: ' + typeOfBool);
    console.log('both are equal');


} else if(predecition === bool) { // strict comparison
    console.log('type of predecition is: ' + typeOfPredecition);
    console.log('type of bool is: ' + typeOfBool);
   console.log('both are not equal');
}

// MEDIUM 5: Use || for a default value: "" || "guest".

let userName = "";

( (userName == "" ) || ( userName === 'guest')) ? console.log('username is not assigned') : console.log('Welcome, ' + userName);
// HARD 6:   Write a function isAdult(age) using >= and <.

 function isAdult(age) {
    if(age >= 18 && age < 65) {
        return true;
    } else {
        return false;
    }
}

console.log(isAdult(20)); // true
console.log(isAdult(70)); // false