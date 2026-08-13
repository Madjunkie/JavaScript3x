// =============================================================
//  TOPIC: PALINDROME CHECK - REVERSE STRING APPROACH
//  A palindrome is a word that reads the SAME forwards and
//  backwards. Example: "madam" -> reversed is "madam" -> same!
//
//  PLAN (the 3 steps):
//   1. Save the original string in a temp variable.
//   2. Reverse the string.
//   3. Compare temp (original) with the reversed string.
//      - If they match        -> it IS a palindrome
//      - If they do NOT match -> it is NOT a palindrome
// =============================================================

function isPalindrome(str) {
  // Step 1: temp keeps the ORIGINAL string safe
  let temp = str;

  // Step 2: reverse the string
  //   split("")  -> turns "madam" into ["m","a","d","a","m"]
  //   reverse()  -> turns that into     ["m","a","d","a","m"]
  //   join("")   -> turns that back into "madam"
  let reversed = str.split("").reverse().join("");

  // Step 3: compare original (temp) with reversed
  if (temp === reversed) {
    return true;  // it is a palindrome
  } else {
    return false; // it is not a palindrome
  }
}

// ---------- TESTING ----------

console.log(isPalindrome("madam"));       // true  (madam reversed = madam)
console.log(isPalindrome("racecar"));     // true
console.log(isPalindrome("hello"));       // false (hello reversed = olleh)
console.log(isPalindrome("12321"));       // true  (numbers work too)
console.log(isPalindrome(""));            // true  (empty string is a palindrome)

// =============================================================
//  EXTRA: Cleaner version with trim + lowercase
//  So "Madam" and "  madam  " also count as palindromes.
// =============================================================

function isPalindromeClean(word) {
  let temp = word.trim().toLowerCase(); // remove spaces, make lowercase
  let reversed = temp.split("").reverse().join("");
  return temp === reversed;
}

console.log(isPalindromeClean("Madam"));       // true (M became m)
console.log(isPalindromeClean("  racecar "));  // true (spaces removed)

// =============================================================
//  FOR LOOP VARIATION - Build the reversed string with a loop
//  Same 3-step plan, but we reverse MANUALLY instead of using
//  split().reverse().join().
//
//  for (let i = str.length - 1; i >= 0; i--) {
//    reversed = reversed + str[i];
//  }
//  We start at the LAST character and walk backwards to index 0,
//  gluing each character onto the growing reversed string.
// =============================================================

function isPalindromeWithLoop(str) {
  // Step 1: temp keeps the ORIGINAL string safe
  let temp = str;

  // Step 2: reverse the string with a for loop
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i]; // add one character at a time
  }

  // Step 3: compare original (temp) with reversed
  if (temp === reversed) {
    return true;  // it is a palindrome
  } else {
    return false; // it is not a palindrome
  }
}

// ---------- TESTING THE FOR LOOP VERSION ----------

console.log(isPalindromeWithLoop("madam"));    // true
console.log(isPalindromeWithLoop("racecar"));  // true
console.log(isPalindromeWithLoop("hello"));    // false (hello reversed = olleh)
console.log(isPalindromeWithLoop("12321"));    // true
console.log(isPalindromeWithLoop(""));         // true

// =============================================================
//  BONUS: TWO-POINTER FOR LOOP (compare from both ends)
//  Walk from the start (i) and the end (j) toward the middle.
//  If ANY pair is different, it is not a palindrome.
//  This is the FASTEST version - it stops early and uses no
//  extra reversed string in memory.
// =============================================================

function isPalindromeTwoPointer(str) {
  for (let i = 0, j = str.length - 1; i < j; i++, j--) {
    if (str[i] !== str[j]) {
      return false; // found a mismatch -> not a palindrome
    }
  }
  return true; // every pair matched -> it is a palindrome
}

console.log(isPalindromeTwoPointer("madam"));   // true
console.log(isPalindromeTwoPointer("hello"));   // false
console.log(isPalindromeTwoPointer("racecar")); // true
