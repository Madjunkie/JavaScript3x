/**
 * Array — an ordered, indexed collection of values (any type) stored under a single variable. Arrays in JS are
  zero-indexed and dynamic (they grow/shrink automatically).
 */


let fruit = [];
let browsers = ["chrome", "firefox", "webkit"];
console.log(browsers[0]);
console.log(browsers.at(-1));
console.log(browsers.length);
console.log(fruit.length);

// For the Negative indexed, use the at / else it will give undefined
console.log(browsers[-1]); //we will use [] hen we use direct index
console.log(browsers.at(0)); // chrome will displayed in console. when we use at we need to ue () 

//==========================================================
// Arrays methods
//==========================================================

// get the index values:

let a = [10,11,12,12,14]

console.log(a[1]); // output: 11

console.log(a.at(1)); // output: 11

console.log(a.at(-1)); // output: 14 -> checks reverse 

//==========================================================
// types of array creation
//==========================================================
 
//3 ways to create arrays:

  //1.   most common
   
       let arr = [1, 2, 3];
       let empty = [];

  //2. constructor
       
       let arr1 = new Array(1, 2, 3);        // [1, 2, 3]
       let empty1 = new Array(5);            // creates array with 5 empty slots (length = 5)

  //3. Array.of() 
       let arr2 = Array.of(1, 2, 3);         // [1, 2, 3]
       let fromStr = Array.from("hello");   // ['h','e','l','l','o']



// ============================================================
// COMMON BEGINNER MISTAKES (creating arrays)
// ============================================================
// MISTAKE 1: new Array(5) gives EMPTY SLOTS, not [5].
//   Wrong:  new Array(5)  -> [ , , , , ]  (length 5, all empty!)
//   Right:  [5]  -> [5]  (one item)
//   Right:  Array.from({length: 5})  -> [undefined x5]  (if needed)
//
// MISTAKE 2: Using [-1] to get the last item.
//   Wrong:  browsers[-1]  -> undefined
//   Right:  browsers.at(-1)  -> "webkit"
//   Truth:  only .at() supports negative indexes.
//
// MISTAKE 3: Forgetting that arrays can hold ANY type.
//   [1, "two", true, null, {a:1}, [2,3]]  — all fine!
//   Truth:  JS arrays are not type-restricted.
//
// MISTAKE 4: Using the Array constructor with one number
//           thinking it creates an array with that value.
//   new Array(3)  -> length 3 (empty slots)
//   new Array(3, 4) -> [3, 4]  (two items!)
//   Truth:  ONE number = length. MULTIPLE args = items.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use [] for normal arrays (the common way).
// - Use Array.of() when you want items, not length:
//   Array.of(5)  -> [5]
// - Use Array.from() to convert iterables/array-likes.
// - Avoid new Array() with a single number (empty slots trap).
// - In automation: build expected arrays with literals,
//   convert DOM lists with Array.from().

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What does new Array(5) create?
// A: An array of length 5 with EMPTY slots — not [5]!
//
// Q: 3 ways to create an array?
// A: 1) literals  [1,2,3]
//    2) new Array(1,2,3)
//    3) Array.of(1,2,3) / Array.from("abc")
//
// Q: How do you convert "hello" into an array of letters?
// A: Array.from("hello")  -> ['h','e','l','l','o']
//    or  [..."hello"]

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Create ["chrome","firefox"] with a literal.
// EASY 2:   Create the same with new Array().
// EASY 3:   Create the same with Array.of().
// MEDIUM 4: Explain the difference between new Array(3)
//           and Array.of(3).
// MEDIUM 5: Convert "abc" to an array 3 ways.
// HARD 6:   Create [1,2,...,100] with Array.from({length:100},
//           (_, i) => i + 1).

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   Array.from(page.$$('li')) — convert to real array.
// CYPRESS:      Array.from(cy.$$(...)) for DOM collections.
// SELENIUM:     convert WebElement lists to arrays for mapping.
// NODE.JS:      Array.from(process.argv) slices, Set -> array.
// AUTOMATION:   converting NodeList/Set/arguments into arrays
//   so you can use map/filter/find on them.
// ============================================================



                             



