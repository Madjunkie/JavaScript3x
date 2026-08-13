// ============================================================
// String_Extra.js — SPLIT, JOIN & REPLACE
// Concept: cutting a string into pieces (split), gluing pieces
// back together (join), and swapping text (replace).
// Strings are immutable — every method returns a NEW string.
// ============================================================

let url = "https://app.vwo.com?app=pramod";
console.log(url.replace(/app/g, "qa"));
// Output: https://qa.vwo.com?qa=pramod
// The regex /app/g replaces EVERY "app" (the g flag = global).
// Without g, only the FIRST "app" would change.

// ------------------------------------------------------------
// 1) REPLACE — swap text
// ------------------------------------------------------------
// replace("old", "new")     -> replaces the FIRST match only
// replaceAll("old", "new")  -> replaces EVERY match
// replace(/old/g, "new")    -> regex version of replaceAll

let sentence = "FAIL FAIL FAIL";
console.log(sentence.replace("FAIL", "PASS"));     // "PASS FAIL FAIL"
console.log(sentence.replaceAll("FAIL", "PASS"));  // "PASS PASS PASS"
console.log(sentence.replace(/FAIL/g, "PASS"));    // "PASS PASS PASS"

// ------------------------------------------------------------
// 2) SPLIT — cut a string into an array of pieces
// ------------------------------------------------------------
// split(",")  -> cut at every comma
// split("")   -> cut at every character
// split(" ")  -> cut at every space

console.log("pass,fail,skip".split(","));  // ["pass","fail","skip"]
console.log("hello".split(""));            // ["h","e","l","l","o"]
console.log("a b c".split(" "));           // ["a","b","c"]

// ------------------------------------------------------------
// 3) JOIN — glue an array back into ONE string
// ------------------------------------------------------------
// join("-") -> glue pieces with "-" between them
// join("")  -> glue with nothing between

let parts = ["2024", "03", "07"];
let date = parts.join("-");
console.log(date);                           // "2024-03-07"

console.log(["a", "b", "c"].join(""));       // "abc"
console.log(["a", "b", "c"].join(" | "));    // "a | b | c"

// ------------------------------------------------------------
// 4) THE FULL CYCLE: split -> transform -> join
// ------------------------------------------------------------
// A common SDET pattern: cut text into pieces, change each
// piece, then glue it back.

let csv = "one,two,three";
let upper = csv.split(",").map(w => w.toUpperCase()).join(",");
console.log(upper);  // "ONE,TWO,THREE"

// Reorder a date from YYYY-MM-DD to DD-MM-YYYY:
let dateParts = "2024-03-07".split("-");     // ["2024","03","07"]
let reordered = [dateParts[2], dateParts[1], dateParts[0]].join("-");
console.log(reordered);                      // "07-03-2024"

// ============================================================
// COMMON BEGINNER MISTAKES (split / join / replace)
// ============================================================
// MISTAKE 1: Forgetting replace only changes the FIRST match.
//   Wrong:  "FAIL FAIL".replace("FAIL", "PASS") // "PASS FAIL"
//   Right:  replaceAll("FAIL", "PASS")  or  replace(/FAIL/g, ...)
//
// MISTAKE 2: Forgetting that split returns an ARRAY.
//   "a,b".split(",") is an array — use [0], [1], or join().
//
// MISTAKE 3: Confusing split and join (opposites).
//   split  -> string → array (CUTS)
//   join   -> array → string (GLUES)
//
// MISTAKE 4: Not assigning the result (strings are immutable).
//   Wrong:  url.replace(/app/g, "qa");  // result is LOST!
//   Right:  url = url.replace(/app/g, "qa");

// ============================================================
// BEST PRACTICES
// ============================================================
// - Use replaceAll (or /regex/g) when you want EVERY match.
// - Use split + join for parsing/formatting text (CSV, dates).
// - Always assign the result — original strings never change.
// - Test the regex g flag: /pattern/g = global, /i = case-insensitive.
// - In automation: parse CSV fixtures, reorder dates, and
//   normalize dynamic text with split/join/replace.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: replace vs replaceAll?
// A: replace changes the FIRST match. replaceAll changes
//    EVERY match (or use /pattern/g).
//
// Q: What does "a,b,c".split(",") return?
// A: An array: ["a", "b", "c"].
//
// Q: What does ["a","b"].join("-") return?
// A: The string "a-b".
//
// Q: How do you reorder a date string?
// A: split("-") into parts, rearrange, join("-") back.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   "hello world".split(" ")            -> ["hello","world"]
// EASY 2:   ["red","green"].join(", ")          -> "red, green"
// EASY 3:   "abc".replace("b", "X")             -> "aXc"
// MEDIUM 4: "fail fail".replaceAll("fail","pass") -> "pass pass"
// MEDIUM 5: Reverse a word: "abc".split("").reverse().join("")
//           -> "cba"
// HARD 6:   Parse "name=John;age=30" into
//           {name: "John", age: "30"} using split(";").
//           Hint: split each pair by "=".

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   parse dynamic text: text.split(" ").pop()
// CYPRESS:      format expected dates: parts.join("/")
// SELENIUM:     extract order id from a string with split.
// NODE.JS:      parse CSV, query strings, log lines.
// AUTOMATION:   normalizing API responses and UI text is
//   split/join/replace done every single day.
// ============================================================
