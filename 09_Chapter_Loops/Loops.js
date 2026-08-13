
/**
 * I - Init /  -  initialization 

C - Condition

U - Updation - You can use whichever you want pre or post, (we are using the the variable in the next) , // i++,++i


 */

/**
 * FOR LOOP
 */

for(let i=0 ; i<=10; i++){
console.log("Hello said "+i);
}

//===========================================================

// pre-incrimet will not change i value

for(let i=0 ; i<=10; ++i){

console.log("Hello said "+i);
}


// we can use any variable

// when we want to include the vaue we should use '='

for(let madhu=0 ; madhu<10; madhu++){

if(madhu > 8){
console.log('his birthday is in Auguist.');
}else if(madhu <8){
console.log('his birthday is not in Auguist.');
}
}


 //-------------------------------------------------------------------------------------------
/**
 * WHILE LOOP
 */

 let attempt = 0; // Init - 1

    while(attempt < 3){ // Condition - 2
    console.log('Attempt: '+attempt);
    attempt++; // UPDATION - 3

}

//------------------------------------------------------------------------------------
/**
 * DO WHILE
 * 
 *  will always execute at least one time
 * 
 * 
 */

let retry = 0;

do{
    console.log('executing : '+retry);
    retry++
}while(retry < 5);

// ============================================================
// COMMON BEGINNER MISTAKES (loops)
// ============================================================
// MISTAKE 1: Infinite loop (forgetting the update).
//   Wrong:  let i = 0; while (i < 5) { }  // never ends!
//   Truth:  always make progress: i++ inside the body.
//
// MISTAKE 2: Off-by-one with <= vs <.
//   Wrong:  for (let i = 0; i <= 10; i++)  // runs 11 times
//   Right:  for (let i = 0; i < 10; i++)   // runs 10 times
//   Use <= ONLY when you truly want to include the last number.
//
// MISTAKE 3: Using = instead of ==/=== in a condition.
//   Wrong:  if (i = 5)  // assigns 5, ALWAYS truthy -> infinite loop!
//   Right:  if (i === 5)
//
// MISTAKE 4: Forgetting that do-while ALWAYS runs once.
//   do { ... } while (false)  // body still runs once!
//   Truth:  use do-while only when "run at least once" is
//   what you want.
//
// MISTAKE 5: Modifying the loop variable twice.
//   for (let i = 0; i < 5; i++) { i++; }  // skips numbers!

// ============================================================
// BEST PRACTICES
// ============================================================
// - for   -> known number of iterations (index-based).
// - while -> unknown count, condition-checked BEFORE body.
// - do-while -> must run at least once, checked AFTER body.
// - Use let (block-scoped) for loop counters, never var.
// - Keep loop bodies short; extract logic into functions.
// - In automation: while for retry loops with a max count,
//   for for iterating fixed lists.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: for vs while vs do-while?
// A: for = known count. while = check first, maybe 0 runs.
//    do-while = run first, check after (ALWAYS at least 1 run).
//
// Q: How do you avoid an infinite loop?
// A: Always update the condition variable, and add a safety
//    max-count guard in automation retry loops.
//
// Q: What does this print?  let i = 0; do { i++; } while (i < 3);
// A: The body runs 3 times; i ends at 3.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Print 1..5 with a for loop.
// EASY 2:   Print 1..5 with a while loop.
// EASY 3:   Print 1..5 with a do-while loop.
// MEDIUM 4: Print only even numbers from 1..10.
// MEDIUM 5: Retry loop: try 3 times, break on success.
// HARD 6:   Nested loop: print a 3x3 multiplication table.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   retry logic: while (attempt < 3) { try... }
// CYPRESS:      cy.retryable() style loops for flaky tests.
// SELENIUM:     WebDriverWait polls in a while loop.
// NODE.JS:      reconnect loops, batch processing, pagination.
// AUTOMATION:   retries, waiting for conditions, iterating
//   test data — loops are everywhere in frameworks.
// ============================================================