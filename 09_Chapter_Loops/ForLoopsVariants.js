

// 1) for loop with in for loop (nested for-loop)
// for loop — old-school, full control (index + condition)

 let arr = [10, 20, 30];
    for (let i = 0; i < arr.length; i++) {
      console.log(arr[i]);   // 10, 20, 30
    }



// for...of loop — clean, gives values directly (ES6)

    for (let val of arr) {
      console.log(val);      // 10, 20, 30
    }

 // for...in loop — gives keys (indices), avoid for arrays

    for (let index in arr) {
      console.log(index);    // "0", "1", "2"
    }

 //   forEach() method — functional style, takes a callback

    arr.forEach((val, index) => {
      console.log(index, val);  // 0 10, 1 20, 2 30
    });

    /**
     * - Use for...of when you just need values
       - Use forEach when you also need the index
       - Use for when you need early break/continue
     */


      console.log('-'.repeat(50)+ 'Test'+'-'.repeat(50));


       for (let i = 0; i < 5; i++) { if (i === 3) break; } 

       console.log(i);

       console.log('-'.repeat(46)+ 'Test End'+'-'.repeat(50));

// ============================================================
// NOTE ON THE CODE ABOVE (important!)
// ============================================================
// `let i` is block-scoped — it exists ONLY inside the for loop.
// console.log(i) AFTER the loop -> ReferenceError: i is not defined!
// (If you run this file, the error stops the program here.)
// Fix: declare i OUTSIDE the loop, or log it INSIDE the loop:
//
//   let i = 0;  for (; i < 5; i++) { if (i === 3) break; }
//   console.log(i);  // 3  (works! i lives outside the loop)

// ============================================================
// COMMON BEGINNER MISTAKES (loops)
// ============================================================
// MISTAKE 1: Using let outside its block.
//   Wrong:  for (let i = 0; i < 3; i++) {}
//           console.log(i);   // ReferenceError!
//   Truth:  let is block-scoped. Declare it outside if you
//           need it after the loop.
//
// MISTAKE 2: Using for...in on arrays.
//   for (let i in arr) gives STRING keys ("0","1","2").
//   Right:  for (let val of arr)  // values
//   Right:  arr.forEach((v, i) => ...)  // value + index
//
// MISTAKE 3: Modifying an array while iterating it.
//   arr.forEach((v) => { arr.push(v*2); })  // INFINITE loop!
//   Truth:  collect into a NEW array, or iterate a copy.
//
// MISTAKE 4: forEach can't break/return early.
//   No `break` in forEach! Use for...of (or .some()/.every())
//   when you need to stop early.
//
// MISTAKE 5: Off-by-one in a classic for loop.
//   Wrong:  for (let i = 0; i <= arr.length; i++)  // one too far!
//   Right:  for (let i = 0; i < arr.length; i++)

// ============================================================
// BEST PRACTICES
// ============================================================
// - for...of -> just need VALUES (cleanest).
// - forEach  -> need the INDEX too.
// - for      -> need break/continue or index control.
// - for...in -> NEVER for arrays (it is for object keys).
// - Don't mutate while iterating — build a new array.
// - In automation: forEach over collected element texts,
//   for...of over API response arrays.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: for...of vs forEach?
// A: for...of works with break/continue/await and any
//    iterable. forEach gives you (value, index) but cannot
//    break early.
//
// Q: Why avoid for...in for arrays?
// A: It iterates keys as STRINGS and can include inherited
//    properties — meant for object keys.
//
// Q: How do you break out of a forEach?
// A: You can't. Use for...of, or .some() (stops when the
//    callback returns true).

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   for...of over ["a","b","c"], log each.
// EASY 2:   forEach with (value, index), log both.
// EASY 3:   Classic for loop printing arr[i].
// MEDIUM 4: Break out of a loop at index 1 (use for...of + break).
// MEDIUM 5: Sum an array with a for loop, then with reduce.
// HARD 6:   Collect only even values while iterating
//           [1..10] into a NEW array (no filter).

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   for (const row of rows) { ... } over locators.
// CYPRESS:      cy.each() for DOM lists.
// SELENIUM:     for (let el of elements) { el.click(); }
// NODE.JS:      iterate config arrays, log lines, API pages.
// AUTOMATION:   iterating collected results and asserting on
//   each one is the most common pattern in test suites.
// ============================================================