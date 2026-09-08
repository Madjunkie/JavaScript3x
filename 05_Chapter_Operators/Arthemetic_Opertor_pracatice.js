// EASY 1:   Add, subtract, multiply, divide 20 and 6.

let a = 10;

let b = 2

console.log("addition of a and b is " + (a + b));

console.log("subtraction of a and b is " + (a - b));

console.log("multiplication of a and b is " + (a * b));

let x = 20 , y = 6;

console.log("division of x and y is " + (x / y));

// EASY 2:   Find the remainder of 17 % 5.       -> 2

let p = 17;

let q  = 5;

console.log("remainder of p and q is " + (p % q));

// EASY 3:   Compute 3 ** 4.                     -> 81

console.log("3 raised to the power of 4 is " + (3 ** 4));

// MEDIUM 4: Predict: "5" + 5, "5" - 5, 5 * "5".
console.log("Prediction for '5' + 5: " + ("5" + 5)); 
console.log("Prediction for '5' - 5: " + ("5" - 5));
console.log("Prediction for 5 * '5': " + (5 * "5"));

// MEDIUM 5: Fix 0.1 + 0.2 to show 0.3.

console.log('type of 0.1: ' + typeof 0.1);
console.log('type of 0.2: ' + typeof 0.2);
let m = 0.1;
let n = 0.2;

console.log('m formatted to 1 decimal place: ' + m.toFixed(1));
console.log('n formatted to 1 decimal place: ' + n.toFixed(1));

console.log("addition of m and n is " + (m+n).toFixed(1));


// HARD 6:   Check if a number is even using % 2.

let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
 const evenArr = [];
        for (array of array){

            if(array % 2 ===0){
              //  console .log(array + " is even");
                evenArr.push(array);
            }else{
                console.log(array + " is odd");

            }
            
}

console.log("Even numbers in the array are: " + evenArr);
