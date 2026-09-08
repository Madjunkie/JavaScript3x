let a = 6
let b = 7

// console.log(a )
// console.log(b)

// a is already declared bellow
// let a = 10

// re assign 

a = "c";

a = 1;

b = false;

console.log(a)   

console.log(b)

console.log(a + " " + b)

function swapValues(a, b) {
    let temp = a; // store the value of a in temp   
    a = b; // b value is assigned to a
    b = temp; // temp value is assigned to b
    console.log('a: ' + a);
    console.log('b: ' + b);
}

console.log('Before swap: a = ' + a + ', b = ' + b);
swapValues(a, b);