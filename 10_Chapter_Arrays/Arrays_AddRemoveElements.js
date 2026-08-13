let arr = [1, 2, 3];
console.log(arr);

// Add to END
arr.push(4);
console.log(arr);

// Remove from END
arr.pop();
console.log(arr);

arr.push(5, 6);
console.log(arr);

// Add to BEGINNING
arr.unshift(0);
console.log(arr);

// Remove from BEGINNING
arr.shift();
console.log(arr);

// [ 1, 2, 3, 5, 6 ]

arr.splice(2, 1);
console.log(arr);

arr.splice(2, 0, 99);
console.log(arr);

arr.splice(1, 2, 10, 20);
console.log(arr);

// ============================================================
// COMMON BEGINNER MISTAKES (add / remove elements)
// ============================================================
// MISTAKE 1: Forgetting that splice MUTATES the original.
//   let a = [1,2,3];  a.splice(1,1);  -> a is now [1,3]!
//   Truth:  splice changes the array in place. Copy first
//           if you need the original.
//
// MISTAKE 2: Confusing splice with slice.
//   splice(start, count) -> removes count items (MUTATES)
//   slice(start, end)    -> copies items (does NOT mutate)
//   They sound alike but work completely differently!
//
// MISTAKE 3: Wrong splice arguments.
//   Wrong:  arr.splice(2, 1, 99);   // replaces 1 item at index 2
//   Right:  arr.splice(2, 0, 99);   // INSERTS 99 at index 2
//   (deleteCount 0 = insert, 1 = replace, 2 = replace 2...)
//
// MISTAKE 4: Using shift/unshift on big arrays (slow).
//   Moving the whole array is O(n). For queues, consider
//   using push + index pointers, or a deque library.

// ============================================================
// BEST PRACTICES
// ============================================================
// - push/pop for the END (fast O(1)).
// - shift/unshift for the START (only for small arrays).
// - splice for insert/replace/delete anywhere.
// - NEVER modify an array while iterating over it with
//   forEach (indexes shift!). Iterate backward or copy first.
// - In automation: build expected lists with push, then
//   compare with the actual UI list.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What do push/pop/shift/unshift do?
// A: push = add to end, pop = remove from end,
//    shift = remove from start, unshift = add to start.
//
// Q: What is the difference between splice and slice?
// A: splice MUTATES (removes/replaces/inserts in place).
//    slice COPIES a portion into a new array.
//
// Q: Which add/remove operations are fastest?
// A: push and pop (O(1)). shift/unshift are O(n).

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   push 2 items and pop 1 — print the array.
// EASY 2:   unshift and shift — print the array.
// EASY 3:   splice(1, 1) to remove the second item.
// MEDIUM 4: splice(2, 0, "x") to insert without deleting.
// MEDIUM 5: Replace 2 items at index 1 with splice.
// HARD 6:   Build a simple queue (FIFO) with push + shift,
//           then one with push + index pointer (fast).

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   collect tab titles as pages open: titles.push().
// CYPRESS:      accumulate API responses in arrays.
// SELENIUM:     gather element texts: texts.push(el.getText()).
// NODE.JS:      request queues, log buffers, chunk processing.
// AUTOMATION:   collecting results during a loop, then
//   asserting the collected array equals the expected one.
// ============================================================