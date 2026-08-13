
console.log("Hello, World!"); // Output: Hello, World!

// ============================================================
// WHAT THIS LINE DOES (line by line)
// ============================================================
// console  -> the browser/Node "console" object (a toolbox).
// .log     -> the tool inside it that PRINTS text.
// ("...")  -> parentheses hold WHAT to print.
// "Hello, World!" -> a STRING (text) — printed as-is.
// ;        -> ends the statement (optional but recommended).
//
// This is the FIRST program in every language — it proves
// your setup works and that you can see output.

// ============================================================
// COMMON BEGINNER MISTAKES
// ============================================================
// MISTAKE 1: Wrong quotes or missing quotes.
//   Wrong:  console.log(Hello, World!);  // ReferenceError!
//   Right:  console.log("Hello, World!");
//
// MISTAKE 2: Forgetting parentheses.
//   Wrong:  console.log "Hello";  // SyntaxError!
//   Right:  console.log("Hello");
//
// MISTAKE 3: Typos — console.log vs consol.log.
//   Wrong:  consol.log("Hi");  // ReferenceError!
//   Truth:  JavaScript is case-sensitive: Console != console.
//
// MISTAKE 4: Using single vs double quotes inconsistently.
//   'Hello' and "Hello" are BOTH valid — just close the
//   same quote you opened.

// ============================================================
// BEST PRACTICES
// ============================================================
// - End statements with ; (consistent).
// - Use console.log to SEE what your code produces.
// - Keep strings in quotes (single or double — pick one).
// - In automation: console.log is replaced by expect() /
//   assertions — but it is still the best debugging tool.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What does console.log do?
// A: Prints its argument to the console (terminal/devtools).
//
// Q: What is the first program everyone writes?
// A: "Hello, World!" — proves the environment works.
//
// Q: Is JavaScript case-sensitive?
// A: Yes — console.log, Console.log, and CONSOLE.LOG are
//    three different things.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   Print your name.
// EASY 2:   Print two strings with console.log.
// EASY 3:   Print a number: console.log(42).
// MEDIUM 4: Print a variable's value.
// MEDIUM 5: Print multiple values with commas.
// HARD 6:   Print the result of 5 + 5.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// NODE.JS:      every script starts by logging output.
// AUTOMATION:   console.log debug lines, test-run banners,
//   and result printing — before frameworks took over,
//   console.log WAS the report. Still the #1 debug tool.
// ============================================================

