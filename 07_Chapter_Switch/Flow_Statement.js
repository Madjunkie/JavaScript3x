
let responseCode = 200;

switch (responseCode) {
    case 200:
        console.log("OK");
        break;
    case 404:
        console.log("Not Found");
        break;   
        
    case 500:
        console.log("Internal Server Error");
        break;
}


console.log('==============================================================');

// switch grouping

let browser = "Chrome";

switch (browser) {

    case "Chrome":
    case "Firefox":
    case "Edge":
        console.log("Supported Browser");
        break;
    default:
        console.log("Unsupported Browser");

}


console.log('==============================================================');

// question 1 without break statement

let day = 2;

switch (day) {
    case 1:
        console.log("Monday");
    case 2:
        console.log("Tuesday");
    case 3:
        console.log("Wednesday");
    case 4:
        console.log("Thursday");
    case 5:
        console.log("Friday");
}


console.log('==============================================================');


// question 2 printing defualt

let day1 = 6;

switch (day1) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("Invalid day");
}

console.log('==============================================================');

// question 3 having same value for multiple cases

let day2 = 3;

switch (day2) {
    case 1:
        console.log("Weekday");
        break;
    case 1:
        console.log("Workday");
        break;
    default:
        console.log("Invalid day");
}

// ============================================================
// COMMON BEGINNER MISTAKES (switch)
// ============================================================
// MISTAKE 1: Forgetting `break` -> FALL-THROUGH!
//   Without break, execution continues into the next case.
//   (See "question 1" above — day = 2 prints Tuesday,
//   Wednesday, Thursday, Friday!)
//
// MISTAKE 2: Duplicate case values.
//   (See "question 3" — two `case 1:` blocks. JS uses the
//   FIRST match; the second case is unreachable. No error,
//   just a silent bug.)
//
// MISTAKE 3: Comparing with == inside switch (it uses ===).
//   switch("5") { case 5: ... }  // NO match! "5" !== 5
//
// MISTAKE 4: Forgetting `default` (optional, but good practice).
//   Truth:  default runs when NO case matches. Put it last.

// ============================================================
// BEST PRACTICES
// ============================================================
// - ALWAYS include break (or return) in each case.
// - Group related cases without break on purpose:
//   case "Chrome": case "Firefox":  // shared body
// - Always add a default for unknown values.
// - Use switch for many related fixed values; if/else for
//   ranges (age >= 18).
// - In automation: switch on status codes, browser names,
//   environment names.

// ============================================================
// INTERVIEW QUESTIONS (quick-fire answers)
// ============================================================
// Q: What happens if you forget break?
// A: Fall-through — the next case's code runs too, until a
//    break is hit.
//
// Q: switch vs if/else — when to use which?
// A: switch = many exact values (status codes, days).
//    if/else = ranges or complex conditions (age >= 18).
//
// Q: Does switch use == or ===?
// A: Strict equality (===). Types must match.

// ============================================================
// PRACTICE EXERCISES (try them yourself)
// ============================================================
// EASY 1:   switch on a day number with break — print the day.
// EASY 2:   Group "Chrome"/"Firefox"/"Edge" as supported.
// EASY 3:   Add a default for unknown browsers.
// MEDIUM 4: Predict the output of question 1 (day = 2) —
//           explain the fall-through.
// MEDIUM 5: Fix question 3 (duplicate case) — what was wrong?
// HARD 6:   Map HTTP codes (200, 201, 400, 404, 500) to
//           messages with grouped cases and default.

// ============================================================
// REAL PROJECT USAGE (how companies use this)
// ============================================================
// PLAYWRIGHT:   switch on test environment to pick baseURL.
// CYPRESS:      switch on browser to pick viewport size.
// SELENIUM:     switch on response status codes in API tests.
// NODE.JS:      route handlers, command parsers, config maps.
// AUTOMATION:   status-code handling, browser selection,
//   and enum-like decision trees — all classic switch usage.
// ============================================================