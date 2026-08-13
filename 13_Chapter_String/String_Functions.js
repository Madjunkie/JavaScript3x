// =============================================================
//  TOPIC: STRING PROPERTIES & FUNCTIONS (METHODS)
//  A string is a train of character boxes. Each box has an index
//  (position number) starting at 0. String functions are the tools
//  we use to read characters, count them, and look up their codes.
// =============================================================

// ---------- YOUR ORIGINAL CODE (preserved) ----------

// String Properties & Basic Access

let a = "dasdadas\nadasd";
let a2 = 'dasdad "a"sdsa\ndasd';

let str = "Hello, World!";
console.log(str.length); // start 1
console.log(str[0]); // index = 0
console.log(str[7]);
console.log(str.at(-1));
console.log(str.at(-6));

// charAt()
str.charAt(0);
str.charCodeAt(0);  // 72

// =============================================================
//  SECTION 1 - THE STRING AS A TRAIN OF CHARACTERS
//  Every character has an index (position), and the index starts
//  at 0, NOT 1. That is why str[0] is "H", not "e".
// =============================================================

//    "Hello, World!"
//     index:  0    1    2    3    4    5    6    7    8    9   10   11   12
//            +----+----+----+----+----+----+----+----+----+----+----+----+----+
//            | H  | e  | l  | l  | o  | ,  |    | W  | o  | r  | l  | d  | !  |
//            +----+----+----+----+----+----+----+----+----+----+----+----+----+

// =============================================================
//  SECTION 2 - PROPERTY vs METHOD
//  PROPERTY  = a fact about the string  ->  str.length   (no parens)
//  METHOD    = an action you perform    ->  str.charAt(0) (with parens)
// =============================================================

console.log("PROPERTY str.length =", str.length); // 13

// =============================================================
//  SECTION 3 - ACCESSING CHARACTERS: str[i] vs .charAt() vs .at()
//  All three read ONE character. The difference:
//   - str[i]      : modern, works with [0], returns undefined if out of range
//   - .charAt(i)  : old, returns "" if out of range
//   - .at(i)      : NEWEST, supports NEGATIVE indexes (-1 = last char)
// =============================================================

console.log(str[0]);            // H   (first character)
console.log(str.charAt(0));     // H   (same result, older way)
console.log(str.at(0));         // H   (same result, newest way)

// Negative indexes count from the END of the string
console.log(str.at(-1));        // !   (last character)
console.log(str.at(-6));        // W   (6th character from the end)

// =============================================================
//  SECTION 4 - WHAT HAPPENS WHEN THE INDEX IS OUT OF RANGE
// =============================================================

console.log(str[999]);          // undefined (bracket style)
console.log(str.charAt(999));   // ""        (empty string, old style)
console.log(str.at(999));       // undefined (newest style)

// =============================================================
//  SECTION 5 - charCodeAt(): THE SECRET CODE NUMBER OF A LETTER
//  Every character has a Unicode number (like a library catalog
//  number). H = 72, e = 101, ! = 33, space = 32.
// =============================================================

console.log(str.charCodeAt(0)); // 72  (Unicode of "H")
console.log(str.charCodeAt(1)); // 101 (Unicode of "e")
console.log(str.charCodeAt(6)); // 32  (Unicode of the space)

// =============================================================
//  SECTION 6 - ESCAPE CHARACTERS: \n, \t, \", \'
//  The backslash \ tells JavaScript "the next character is special".
//  \n = newline (press Enter)  
//   \t = tab (press Tab)
//  \" = a quote inside a double-quoted string
//  \' = a quote inside a single-quoted string
// =============================================================

console.log("Line 1\nLine 2");       // prints on two lines
console.log("Column 1\tColumn 2");   // tab between the words
console.log("He said \"hi\"");       // He said "hi"
console.log('It\'s a test');         // It's a test

// In SINGLE quotes, " does not need escaping (it is just a character):
console.log('dasdad "a" sdsa');      // dasdad "a" sdsa

// IMPORTANT: \n counts as ONE character, even though it looks like 2:
let withNewline = "ab\ncd";
console.log(withNewline.length);     // 5  (a, b, newline, c, d)

// =============================================================
//  SECTION 7 - THE FIRST INDEX IS 0 (COMMON BEGINNER TRAP)
//  Beginners think str[1] is the first character. It is NOT.
//  str[0] is first, str[1] is second, str.length - 1 is last.
// =============================================================

console.log(str[0]);              // H    (FIRST character)
console.log(str[str.length - 1]); // !    (LAST character)

// =============================================================
//  SECTION 8 - INTERMEDIATE: FINDING POSITIONS
//  .indexOf("x")  = first position of "x"  (-1 if not found)
//  .lastIndexOf() = last position of "x"
//  .includes("x") = true/false, does it contain "x"?
// =============================================================

console.log(str.indexOf("o"));       // 4   (first "o" is at index 4)
console.log(str.indexOf("World"));   // 7   (the word starts at index 7)
console.log(str.indexOf("z"));       // -1  (not found!)
console.log(str.includes("World"));  // true

// =============================================================
//  SECTION 9 - ADVANCED (SDET STYLE): VALIDATING TEST OUTPUT
//  Automation: read a UI text, then check what it contains.
// =============================================================

let apiResponse = '{"status": "pass", "code": 200}';

console.log(apiResponse.includes('"status": "pass"')); // true
console.log(apiResponse.indexOf("200"));               // 28
console.log(apiResponse.length);                       // 33
console.log(apiResponse.at(-1));                       // } (last char)

// =============================================================
//  SECTION 10 - COMPARISON TABLE (QUICK REVISION)
//  Method            Example               Result
//  ---------------   -------------------   -------
//  .length           "abc".length          3
//  str[i]            "abc"[0]              "a"
//  .charAt(i)        "abc".charAt(0)       "a"
//  .at(i)            "abc".at(-1)          "c"
//  .charCodeAt(i)    "abc".charCodeAt(0)   97
//  .indexOf(s)       "abc".indexOf("b")    1
//  .includes(s)      "abc".includes("b")   true
// =============================================================
