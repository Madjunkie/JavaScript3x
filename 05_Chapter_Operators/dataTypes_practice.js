// EASY 1:   typeof of: 42, "hi", true, undefined, null.
console.log("typeof 42:", typeof 42); // "number"
console.log("typeof 'hi':", typeof "hi");
console.log("typeof true:", typeof true);
console.log("typeof undefined:", typeof undefined);
console.log("typeof null:", typeof null);

// EASY 2:   Array.isArray([1,2]) vs Array.isArray("ab").
let arr = [1, 2];
let str = "ab";
 Array.isArray(arr) ? console.log("arr is an array") : console.log("arr is not an array");
 Array.isArray(str) ? console.log("str is an array") : console.log("str is not an array");
// EASY 3:   Number.isNaN(NaN) vs NaN === NaN.
console.log("Number.isNaN(NaN):", Number.isNaN(NaN));
console.log("NaN === NaN:", NaN === NaN);
// MEDIUM 4: typeof null — explain the bug. 
// MEDIUM 5: Convert "42" to a number and 42 to a string.
let number = 42;
let string = "42";

console.log("Before conversion:", typeof number);
console.log("Before conversion:", typeof string);

let convertedNumber = Number(string);
let convertedString = String(number);

console.log("After string → number:", typeof convertedNumber);
console.log("After number → string:", typeof convertedString);

// HARD 6:   Write a function describe(value) that returns
//           "array", "null", or typeof for anything else.

function describe(value) {
  if (Array.isArray(value)) {
    return "array";
  } else if (value === null) {
    return "null";
  } else {
    return typeof value;
  }
}

// Test the describe function
console.log(describe([1, 2, 3]));
console.log(describe(null));
console.log(describe(42));
console.log(describe("hello"));
console.log(describe(undefined));
console.log(describe({ key: "value" }));