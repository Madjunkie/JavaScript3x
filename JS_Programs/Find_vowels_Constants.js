const data = 'Programming';

const str = data.trim().toLowerCase();

let vowels = 0;
let consonants = 0;

for (let i = 0; i < str.length; i++) {

    let char = str[i];

    if (
        char === 'a' ||
        char === 'e' ||
        char === 'i' ||
        char === 'o' ||
        char === 'u'
    ) {
        vowels++;
    } else if (char >= 'a' && char <= 'z') {
        consonants++;
    }
}

console.log("Vowels: " + vowels);
console.log("Consonants: " + consonants);