

const data = require('fs').readFileSync(0, 'utf8');

console.log('Enter the value : ');

console.log(data , 'Hi there, I am reading the input from the user');


// press contoll D to print output in console 

// ============================================================
// WHAT THIS CODE DOES (step by step)
// ============================================================
// 1. require('fs') loads Node's File System module.
// 2. readFileSync(0, 'utf8') reads from file descriptor 0 —
//    which is STANDARD INPUT (the keyboard/terminal).
// 3. 'utf8' tells Node to read it as TEXT (not binary).
// 4. The program WAITS until you type something and press
//    Ctrl+D (end of input), then reads everything you typed.
// 5. It prints your input back along with the greeting.

// ============================================================
// COMMON BEGINNER MISTAKES (user input)
// ============================================================
// MISTAKE 1: Expecting readFileSync to be async-friendly.
//   readFileSync BLOCKS the whole program until input arrives.
//   Right:  use readline for interactive prompts.
//
// MISTAKE 2: Forgetting the encoding argument.
//   Wrong:  readFileSync(0)        // returns a Buffer
//   Right:  readFileSync(0, 'utf8') // returns a string
//
// MISTAKE 3: Forgetting that input includes a trailing
//           newline. Trim it: data.trim()
//
// MISTAKE 4: Using this in a browser — it won't work!
//   fs is Node-only. In the browser use prompt() instead.

// ============================================================
// BEST PRACTICES
// ============================================================
// - Prefer readline / process.stdin for interactive prompts.
// - Always .trim() user input before comparing.
// - Wrap input reading in try/catch for file errors.
// - In automation: use process.argv for CLI arguments, or
//   env variables — NOT interactive prompts.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What is file descriptor 0?
// A: Standard input (keyboard). 1 = stdout, 2 = stderr.
//
// Q: readFileSync vs readFile?
// A: readFileSync blocks until done; readFile is async
//    (takes a callback). Prefer async in real apps.
//
// Q: How do you read user input in Node.js?
// A: readline module, process.stdin, or fs readFileSync(0).

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Read input and print it back UPPERCASE.
// EASY 2:   Trim the input and log its length.
// MEDIUM 3: Read a name and print "Hello, <name>!".
// MEDIUM 4: Loop until the user types "quit".
// HARD 5:   Read numbers from stdin and print their sum.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// NODE.JS CLI tools: read config from stdin, accept piped
//   data (like cat file | node script.js).
// AUTOMATION: reading test data from stdin/files, CLI flags,
//   and environment variables instead of prompts.
// ============================================================