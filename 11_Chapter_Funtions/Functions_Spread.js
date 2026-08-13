
// ------------------------------------------------------------
// THE SPREAD OPERATOR (...) - THE UNWRAPPER
// ------------------------------------------------------------
// Imagine you have a gift box filled with 5 candies.
//
//   let box = [candy1, candy2, candy3, candy4, candy5];
//
// Normally, when you give the box to a friend, they get the
// WHOLE box (the whole list). To reach a candy, they must
// open the box and pick: box[0], box[1], box[2]...
//
// The SPREAD operator "..." is like UNWRAPPING the box
// and dumping ALL the candies onto the table, one by one:
//
//   ...box  ->  candy1, candy2, candy3, candy4, candy5
//
// The three dots mean: "spread this list out into single items!"

// ------------------------------------------------------------
// EXAMPLE 1: Math.max() with a list of numbers
// ------------------------------------------------------------
let heights = [130, 145, 120, 150];

// WITHOUT spread - WRONG! Math.max sees ONE box, not 4 numbers
console.log(Math.max(heights)); // Output: NaN (NaN = Not a Number)

// WITH spread - CORRECT! The box is unwrapped into 4 numbers
console.log(Math.max(...heights)); // Output: 150

// TEACHING: Math.max wants SINGLE numbers: Math.max(130, 145, ...)
// But our numbers are packed inside a list (a box).
// The "..." unwraps the box, so Math.max finally sees:
//   Math.max(130, 145, 120, 150)  ->  the biggest is 150!

// ------------------------------------------------------------
// EXAMPLE 2: Passing a list to YOUR OWN function
// ------------------------------------------------------------
function addThree(a, b, c) {
    return a + b + c;
}

let numbers = [2, 4, 6];

// Without spread - WRONG! The function wants 3 numbers,
// but we give it ONE list. So b and c become undefined.
console.log(addThree(numbers)); // Output: NaN

// With spread - CORRECT! The list is unwrapped into 3 items.
console.log(addThree(...numbers)); // Output: 12

// TEACHING: addThree is a robot that needs 3 separate candies.
// The list [2, 4, 6] is a closed box. "..." unwraps it and
// hands the robot: 2, then 4, then 6. The robot adds them: 12!

// ------------------------------------------------------------
// EXAMPLE 3: Spreading TWO lists in ONE call
// ------------------------------------------------------------
function buyFruits(fruit1, fruit2, fruit3, fruit4) {
    console.log("Bought: " + fruit1 + ", " + fruit2 + ", " + fruit3 + ", " + fruit4);
}

let apples = ["apple", "pear"];
let berries = ["strawberry", "blueberry"];

buyFruits(...apples, ...berries);
// Output: Bought: apple, pear, strawberry, blueberry

// TEACHING: We can unwrap as many boxes as we want!
// ...apples dumps apple, pear
// ...berries dumps strawberry, blueberry
// The robot receives 4 single fruits in a row. Yum!

// ------------------------------------------------------------
// EXAMPLE 4: Spread with normal numbers too
// ------------------------------------------------------------
let scores = [10, 20];

console.log(Math.max(...scores, 30, 5)); // Output: 30

// TEACHING: We can MIX unwrapped items with normal single items!
// ...scores becomes 10, 20. Then we add 30 and 5 ourselves.
// So Math.max sees: max(10, 20, 30, 5) -> 30 is the biggest.

// ------------------------------------------------------------
// EXAMPLE 5: Copying a list with spread (bonus!)
// ------------------------------------------------------------
let original = ["red", "blue"];
let copy = [...original];

copy.push("green");

console.log(original); // Output: [ 'red', 'blue' ]  (safe!)
console.log(copy);     // Output: [ 'red', 'blue', 'green' ]

// TEACHING: copy = [...original] copies every color into a
// NEW box. Now the two boxes are separate. Adding green to
// the copy does NOT touch the original box. Nice trick!

// ============================================================
// DON'T CONFUSE SPREAD WITH REST - THE TWO BROTHERS
// ============================================================
// Both use "...", but they work in OPPOSITE directions!
//
// SPREAD  -> used when CALLING a function:
//            takes a LIST  and unwraps it into single items
//            Math.max(...heights)
//
// REST    -> used when WRITING a function:
//            takes single items and packs them INTO a list
//            function sum(...allNumbers) { }
//
// SPREAD: box -> candies on the table (unwrap)
// REST:   candies on the table -> box (pack up)
//
// Example of REST (the other brother):
function sumAll(...nums) {
    let total = 0;
    for (let n of nums) {
        total = total + n;
    }
    return total;
}

console.log(sumAll(1, 2, 3));      // Output: 6
console.log(sumAll(10, 20, 30, 40)); // Output: 100

// TEACHING: sumAll doesn't know how many numbers will come.
// The REST "...nums" catches ALL of them and packs them into
// one list, so the robot can add them up with a loop.
// No matter how many numbers we throw at it, it catches all!

// ============================================================
// ONE-LINE SUMMARY
// ============================================================
// "..." = unwrap the box! (spread)
// When you call a function and want to give it each item
// from a list separately, put "..." in front of the list:
//
//   doStuff(...myList)
//
// It's like emptying a bag of marbles onto the table
// instead of handing over the whole closed bag!
// ------------------------------------------------------------

// ============================================================
// COMMON BEGINNER MISTAKES (spread)
// ============================================================
// MISTAKE 1: Using spread on the WRONG side (objects vs arrays).
//   Wrong:  Math.max(...{a: 1, b: 2})   // objects aren't iterable
//   Right:  Math.max(...[1, 2])
//   (You CAN spread objects into objects: {...objA, ...objB})
//
// MISTAKE 2: Forgetting that spread makes a SHALLOW copy.
//   let a = [[1],[2]]; let b = [...a];  b[0][0] = 99;
//   -> a[0][0] is ALSO 99 (inner arrays are shared!)
//   Truth:  spread copies the outer list, not the inner ones.
//
// MISTAKE 3: Using ... in the wrong place in a function call.
//   Wrong:  f(a, ...b, ...c)   // multiple spreads in args OK,
//           but ... must not be after regular args in OLD code.
//   Truth:  modern JS allows spreading anywhere in the call.
//
// MISTAKE 4: Confusing spread (...) with rest parameters.
//   Spread = UNWRAPS a list when CALLING.
//   Rest   = PACKS items into a list when DEFINING.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use spread for easy array/object copying (avoid mutation).
// - Prefer Math.max(...arr) over manual loops.
// - Combine arrays: [...a, ...b] (cleaner than concat).
// - Use rest parameters (...args) in functions that accept
//   any number of arguments.
// - Remember: spread is shallow — deep clones need more.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What does the spread operator do?
// A: It expands an iterable (array/string/object) into
//    individual items: Math.max(...[1,2,3]).
//
// Q: Spread vs rest — the difference?
// A: Spread UNWRAPS (call side). Rest PACKS (definition side).
//    Both use "...".
//
// Q: How do you copy an array without sharing memory?
// A: let copy = [...original];  (shallow copy)

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Math.max(...[4, 9, 2])          -> ?  (9)
// EASY 2:   Merge [1,2] and [3,4] with spread -> [1,2,3,4]
// EASY 3:   Copy ["a","b"] and push "c" — original stays safe.
// MEDIUM 4: Rest: write sumAll(...nums) and call it with 5 args.
// MEDIUM 5: Spread a string: [..."abc"] -> ["a","b","c"].
// HARD 6:   Merge two objects: {...user, role: "admin"}.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   test(...args) with spread for dynamic test data.
// CYPRESS:      merging config objects: {...defaults, ...overrides}
// SELENIUM:     passing driver options arrays into constructors.
// NODE.JS:      Express: app.use(...middlewares); spreading
//               query params into API calls.
// AUTOMATION:   merging test config, cloning test data arrays
//   before mutating them, calling functions with dynamic args.
// ============================================================
