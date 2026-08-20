

async function isEvenOrOdd(number) {
    if (typeof number !== 'number') {
        throw new Error('Input must be a number');
    }

    return number % 2 === 0 ? 'Even' : 'Odd';

}

const number = 7839930.5; // You can change this number to test with different values

isEvenOrOdd(number)
.then(result => console.log(`The number ${number} is ${result}.`))
.catch(error => console.error(error.message));