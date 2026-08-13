let fruits = ["banana", "apple", "cherry"];
fruits.sort();
console.log(fruits);
//  alphabetical by default 

let score = [4,3,2];
console.log(score.sort());

let nums = [10,1,21,2];
// nums.sort();
console.log(nums); //  1,2,10,21 -
// Natural Sorting - Lexicographic / string sort 

// Proper Sorting, Asc , Desc
// nums.sort((a,b) => a-b);

nums.sort((a,b) => b-a); // Desc
console.log(nums);

// ============================================================
// COMMON BEGINNER MISTAKES (sorting)
// ============================================================
// MISTAKE 1: Expecting sort() to sort numbers correctly.
//   Wrong:  [10, 1, 21, 2].sort()  -> [1, 10, 2, 21]
//   Truth:  sort() converts to STRINGS by default
//           ("10" < "2" lexicographically!).
//   Right:  [10, 1, 21, 2].sort((a, b) => a - b)  // ascending
//           [10, 1, 21, 2].sort((a, b) => b - a)  // descending
//
// MISTAKE 2: Forgetting that sort MUTATES the array.
//   let a = [3,1,2];  a.sort();  -> a is now [1,2,3]!
//   Right:  copy first if you need the original:
//           let sorted = [...a].sort();
//
// MISTAKE 3: Using a wrong comparator (e.g. returning true).
//   Wrong:  arr.sort((a, b) => a < b)   // unreliable!
//   Right:  arr.sort((a, b) => a - b)   // returns a NUMBER
//
// MISTAKE 4: Forgetting sort() is in-place AND returns the
//           same reference.
//   let b = a.sort();  // b IS a, not a copy!

// ============================================================
// BEST PRACTICES
// ============================================================
// - Always pass a comparator for numbers:
//   (a, b) => a - b   ascending
//   (a, b) => b - a   descending
// - Strings sort alphabetically by default (no comparator).
// - Copy before sorting when the original matters:
//   [...arr].sort()
// - For objects: sort by property:
//   arr.sort((a, b) => a.score - b.score)
// - In automation: sort expected and actual lists, THEN
//   compare — order-independent assertions.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: Why does [10, 1, 2].sort() give [1, 10, 2]?
// A: Default sort compares STRINGS: "1", "10", "2" in
//    dictionary order. Use a comparator for numbers.
//
// Q: How do you sort descending?
// A: arr.sort((a, b) => b - a)
//
// Q: Does sort mutate the original array?
// A: Yes — sort() sorts in place. Copy first if you need
//    the original.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Sort ["banana","apple","cherry"].
// EASY 2:   Sort [3,1,2] ascending with a comparator.
// EASY 3:   Sort [3,1,2] descending with a comparator.
// MEDIUM 4: Sort [{score:5},{score:2}] by score.
// MEDIUM 5: Copy an array, sort the copy, verify the original.
// HARD 6:   Sort ["a10","a2","a1"] naturally (a1, a2, a10)
//           with a custom comparator (hint: compare numbers
//           extracted from the strings).

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   sort table rows by a column before asserting.
// CYPRESS:      sort API results before comparison.
// SELENIUM:     sort element texts to check ordering.
// NODE.JS:      sort log lines by timestamp, data by rank.
// AUTOMATION:   order-independent assertions: sort both
//   lists, then compare — avoids flaky order failures.
// ============================================================