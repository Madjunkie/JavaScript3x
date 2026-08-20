let string = "Hello, World!";


function reverseString(str) {
    if (typeof str !== "string") {
        throw new Error("Input must be a string");
    }
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

console.log(reverseString("Hello, World!")); // Output: !dlroW ,olleHs
