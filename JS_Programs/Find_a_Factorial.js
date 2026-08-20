

let num = 5; // You can change this number to find the factorial of a different number

/**
 * Finds the factorial of a number using recursion
 * @param {number} n - A non-negative integer
 * @returns {number} The factorial of n
 */
function findFactorial(n) {
    if (typeof n !== 'number' || n < 0) {
        throw new Error('Input must be a non-negative number');
    }
    if (n === 0) {
        return 1;
    }
    return n * findFactorial(n - 1);
}

console.log(findFactorial(num)); // Output: 120

/**
 * Finds the factorial of a number using iteration
 * @param {number} n - A non-negative integer
 * @returns {number} The factorial of n
 */
function findFactorialIteration(n) {
    if (typeof n !== 'number' || n < 0) {
        throw new Error('Input must be a non-negative number');
    }
    let factorial = 1;
    for (let i = 1; i <= n; i++) {
        factorial *= i;
    }
    return factorial;
}

console.log(findFactorialIteration(num)); // Output: 120