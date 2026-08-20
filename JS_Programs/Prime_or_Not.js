

let num = 10; // You can change this number to check if it's prime or not

let isPrime = 'YES';

if (num <= 1) {

    isPrime = 'NO';

} else {

    for (let i = 2; i < num; i++) {

        if (num % i === 0) {
            isPrime = 'NO';
            break;
        }

    }
}

console.log(isPrime);