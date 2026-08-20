

async function findLargestNumber(a, b, c) {
    if(typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number') {
        throw new Error('All inputs must be numbers');
    }

if(a > b && a > c) {
    console.log(`The largest number is ${a}`);
} else if(b > a && b > c) {
    console.log(`The largest number is ${b}`);
} else {
    console.log(`The largest number is ${c}`);
}

}

findLargestNumber(7, 20, 115)
    .then(() => console.log('Largest number calculation completed.'))
    .catch(error => console.error(error.message));