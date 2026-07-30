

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