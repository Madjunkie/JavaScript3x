// EASY 1:   let n = 10; n += 5;  -> ?

let initial = 10;
let finalAnswer = 15;

console.log('convert the initial to finalAnswer using += operator');

let temp = initial += 5; // 10 + 5 = 15

if(temp === finalAnswer){
console.log('Success! The final answer is: ' + temp);
}


// EASY 2:   n -= 3;  -> ?
let initial2 = 15;
let finalAnswer2 = 12;
let temp2 = initial2 -= 3; // 15 - 3 = 12
console.log('convert the initial to finalAnswer using -= operator');
if(temp2 === finalAnswer2){
    console.log('Success! The final answer is: ' + temp2);
}
// EASY 3:   n *= 2;  -> ?
let initial3 = 12;
let finalAnswer3 = 24;
console.log('convert the initial to finalAnswer using *= operator');
let temp3 = initial3 *= 2; // 12 * 2 = 24
if(temp3 === finalAnswer3){
console.log('Success! The final answer is: ' + temp3);
}
// MEDIUM 4: Predict the full chain: 10 += 5 -= 3 *= 2 /= 4.
let number = 10;
let predict1 = number += 5; // 10 + 5 = 15
let predict2 = predict1 -= 3; // 15 - 3 = 12
let predict3 = predict2 *= 2; // 12 * 2 = 24
let predict4 = predict3 /= 4; // 24 / 4 = 6
console.log('Predict the full chain: 10 += 5 -= 3 *= 2 /= 4.');
console.log('The final answer is: ' + predict4); // 6

// MEDIUM 5: Accumulate 3 test durations with +=.
 let testDuration = 60 ;
 let totalDuration = 0;
 totalDuration += testDuration; // Add first test duration
 totalDuration += testDuration; // Add second test duration
 totalDuration += testDuration; // Add third test duration
 console.log('Total test duration: ' + totalDuration);

// HARD 6:   Count passes and failures with ++ / += in a loop.

let results = ['pass', 'fail', 'pass', 'pass', 'fail'];
 let passCount = 0; let failCount = 0;

 for (let result of results) {

if (result === 'pass') {
   passCount++; // Increment pass count
} else {
  failCount += 1 ; // failCount = failCount + 1
}

 }

 console.log('Pass count: ' + passCount);
 console.log('Fail count: ' + failCount);