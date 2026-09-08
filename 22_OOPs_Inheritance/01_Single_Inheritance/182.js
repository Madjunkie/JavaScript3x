// =============================================================
//  TOPIC: METHOD OVERRIDING + POLYMORPHISM VIA INHERITANCE
//  (182.js)
//  One parent class Report defines generate(data). Three child
//  classes (HTMLReport, JSONReport, TextReport) OVERRIDE that
//  same method with their own version. The array holds three
//  DIFFERENT report objects, yet the loop calls the SAME
//  method name r.generate(data) on each - and each object
//  does its own thing.
//  "Polymorphism" = many (poly) forms (morph): the same call
//  r.generate(...) takes a different form per object.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Report {
    generate(data) {
        console.log("Raw data: " + data);
    }
}

class HTMLReport extends Report {
    generate(data) {
        console.log("<html><body>" + data + "</body></html>");
    }
}

class JSONReport extends Report {
    generate(data) {
        console.log('{"report": "' + data + '"}');
    }
}

class TextReport extends Report {
    generate(data) {
        console.log("=== REPORT ===\n" + data + "\n==============");
    }
}

let reports = [new HTMLReport(), new JSONReport(), new TextReport()];

reports.forEach(function (r) {
    r.generate("5 tests passed, 1 failed");
    console.log("---");
});

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class Report { generate(data) { ... } }
//    - The PARENT. It provides a DEFAULT generate(): it just
//      prints the raw data. Every child inherits this default
//      until it overrides it.
//
//  class HTMLReport extends Report {
//      generate(data) { console.log("<html><body>" + ...); }
//  }
//    - Child #1. It OVERRIDES generate() to wrap the data in
//      HTML tags. Same method name, same parameter, new body.
//
//  class JSONReport extends Report {
//      generate(data) { console.log('{"report": "' + ...); }
//  }
//    - Child #2. Overrides generate() to print the data as a
//      JSON-like string.
//    - Note the single quotes around the string because the
//      string itself contains double quotes.
//
//  class TextReport extends Report {
//      generate(data) { ... "\n" ... }
//    - Child #3. Overrides generate() to print the data inside
//      ASCII borders. \n inside a string = a real line break.
//
//  let reports = [new HTMLReport(), new JSONReport(),
//                 new TextReport()];
//    - An ARRAY holding three DIFFERENT objects. JavaScript
//      allows this because all three share the same parent
//      type (Report) - they are all "a kind of" Report.
//
//  reports.forEach(function (r) { ... });
//    - Loops over the array. For each object r:
//
//  r.generate("5 tests passed, 1 failed");
//    - THE POLYMORPHIC CALL. The method NAME is always
//      generate(), but WHICH version runs depends on the
//      object:
//        HTMLReport  -> HTML version
//        JSONReport  -> JSON version
//        TextReport  -> Text version
//    - JavaScript looks up the method on the object's OWN
//      class first. Each child HAS its own generate(), so the
//      parent's default is never used here.
//
//  console.log("---");
//    - A separator after each report.
//
//  Expected output of the original program:
//    <html><body>5 tests passed, 1 failed</body></html>
//    ---
//    {"report": "5 tests passed, 1 failed"}
//    ---
//    === REPORT ===
//    5 tests passed, 1 failed
//    ==============
//    ---
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  The word "draw" means one thing for a child and another
//  for an artist: same word, different result.
//  Polymorphism = the same instruction ("generate this
//  report!") behaves differently depending on WHO receives
//  it. The HTML report wraps in tags, the JSON report adds
//  quotes, the text report adds borders - but the loop calls
//  them all with the exact same line of code.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: the same sound() method, different animals
class Animal {
    sound() {
        console.log("Some generic sound");
    }
}
class Dog extends Animal {
    sound() {
        console.log("Woof!");
    }
}
class Cat extends Animal {
    sound() {
        console.log("Meow!");
    }
}
const animals = [new Dog(), new Cat()];
animals.forEach(function (a) {
    a.sound();
});
// -> Woof!
// -> Meow!

// Example 2: the child may also KEEP the parent's default by
// not overriding at all
class Shape {
    describe() {
        console.log("I am a shape");
    }
}
class Circle extends Shape {
}
const c1 = new Circle();
c1.describe();      // -> I am a shape (parent's version used)

// Example 3: overriding with the child's own data - same
// method name, child-specific message
class App {
    start() {
        console.log("App starting");
    }
}
class Game extends App {
    start() {
        console.log("Game starting with 60 FPS");
    }
}
const g1 = new Game();
g1.start();         // -> Game starting with 60 FPS

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: polymorphism through an array of mixed children
class Payment {
    pay(amount) {
        console.log("Paying " + amount);
    }
}
class CreditCard extends Payment {
    pay(amount) {
        console.log("Paying " + amount + " with Credit Card");
    }
}
class UPI extends Payment {
    pay(amount) {
        console.log("Paying " + amount + " with UPI");
    }
}
const payments = [new CreditCard(), new UPI()];
payments.forEach(function (p) {
    p.pay(100);
});
// -> Paying 100 with Credit Card
// -> Paying 100 with UPI

// Example 5: an override that REUSES the parent via super -
// both lines print
class Logger {
    log(msg) {
        console.log("LOG: " + msg);
    }
}
class ErrorLogger extends Logger {
    log(msg) {
        super.log(msg);                 // parent first
        console.log("ERROR: " + msg);   // child adds more
    }
}
new ErrorLogger().log("Disk full");
// -> LOG: Disk full
// -> ERROR: Disk full

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: the SDET report-formatting problem done properly
// - a Reporter parent with a DEFAULT plain format and child
// classes for each format. In real frameworks the same idea
// formats test results into JUnit XML, HTML and JSON.
class Reporter {
    constructor(title) {
        this.title = title;
    }
    format(data) {
        // default format - used when no child overrides
        return "PLAIN: " + this.title + " -> " + data;
    }
    print(data) {
        console.log(this.format(data));
    }
}
class HtmlReporter extends Reporter {
    format(data) {
        return "<h1>" + this.title + "</h1><p>" + data + "</p>";
    }
}
class JsonReporter extends Reporter {
    format(data) {
        return JSON.stringify({ title: this.title, result: data });
    }
}
const reporters = [
    new Reporter("Smoke"),
    new HtmlReporter("Smoke"),
    new JsonReporter("Smoke")
];
reporters.forEach(function (r) {
    r.print("3 passed, 1 failed");
});
// -> PLAIN: Smoke -> 3 passed, 1 failed
// -> <h1>Smoke</h1><p>3 passed, 1 failed</p>
// -> {"title":"Smoke","result":"3 passed, 1 failed"}
//
// The parent's own object still uses the DEFAULT format; the
// children override format() while print() itself is
// inherited unchanged - a clean design.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking the parent method is "deleted" when a
//     child overrides it.
//     It is not - it still exists on Report. A child WITHOUT
//     its own generate() would use it; super.generate(data)
//     can call it from inside an override.
//  MISTAKE 2: typos in the override signature.
//     class HTMLReport extends Report {
//         generate(data) { ... }   // correct
//         Generate(data) { ... }   // WRONG - new method, the
//                                  // parent's generate() is
//                                  // still the one called
//     Method names must match EXACTLY to override.
//  MISTAKE 3: assuming an array can only hold ONE class type.
//     JS arrays happily hold HTMLReport, JSONReport and
//     TextReport together - polymorphism is exactly why the
//     loop can treat them uniformly.
//  MISTAKE 4: using a switch on object type when inheritance
//     would do.
//     Weak: switch (r.constructor.name) { case "HTMLReport":
//     ... } - every new report class needs a new case.
//     Clean: let each class override generate() and call
//     r.generate() - adding a new report needs NO loop
//     change. This is the Open/Closed principle.
//  MISTAKE 5: forgetting that the parent's default
//     generate() exists and expecting an error.
//     If a child forgot to override, the loop silently uses
//     the parent's "Raw data: ..." line. Usually you want a
//     child to ALWAYS override - or keep the default
//     meaningful.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Let the parent define the method NAME + a sensible
//    default; let children override the details.
//  * Keep override signatures identical (name + parameters).
//  * When an override needs the parent's logic too, call
//    super.method() inside it.
//  * Code against the PARENT type in loops/arrays
//    (forEach(r => r.generate(...))) - new subclasses then
//    work with ZERO changes to the caller.
//  * Use polymorphism instead of type-switching - it scales
//    when new report/payment/page classes appear.
//  * Real formatters (HTML/JSON/XML) usually live in their
//    own files as modules, one class per file.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Method overriding works the same in both languages.
//
//  | Concept          | JavaScript            | Java                          |
//  |------------------|-----------------------|-------------------------------|
//  | Override         | generate(data) {...}  | @Override generate(String d)   |
//  | Same signature   | name + params match   | name + params + type match    |
//  | Call parent      | super.generate(d)     | super.generate(d)             |
//  | Polymorphism     | dynamic dispatch      | dynamic dispatch              |
//  | Annotation       | none                  | @Override (optional)          |
//
//  Similarities: both dispatch the call to the object's own
//  class at runtime; both use super.method() to call the
//  parent version; both treat an array of the parent type as
//  polymorphic.
//  Differences: Java has an optional @Override annotation and
//  the compiler checks the signature matches; JS has no
//  annotation and no compile-time check - a typo (Generate)
//  silently creates a NEW method instead of overriding. Java
//  requires the parameter TYPE to match (String data); JS
//  only needs the same name. Java's parent would usually be
//  abstract; JS has no abstract classes - the parent just
//  provides a default implementation.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does "override" mean?
//     A: A child class redefines a method with the SAME name
//        as its parent, giving it its own body.
//  Q2 (Beginner): The loop calls r.generate(...) - which
//     version runs?
//     A: The version belonging to the object's own class:
//        HTMLReport's, JSONReport's or TextReport's.
//  Q3 (Intermediate): What is polymorphism?
//     A: The same method call producing different behaviour
//        depending on the actual object type - one call,
//        many forms.
//  Q4 (Intermediate): Can an override reuse the parent's
//     implementation?
//     A: Yes - call super.generate(data) inside the override
//        and the parent's body runs first.
//  Q5 (Senior SDET): Where is this pattern used in
//     automation?
//     A: Reporters (JUnit XML / HTML / JSON), assertion
//         helpers (soft/hard assert), and page actions that
//         differ per page but share a method name. A test
//         runner loops over reporters and calls
//         reporter.write(result) - adding a new reporter
//         requires NO change to the runner. That is why
//         frameworks stay open for extension.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Build a Shape parent with area() returning 0, plus
//       Circle and Square children that override it.
//    2. Add an XMLReport child to the original 182.js file
//       and add it to the array - run and observe.
//    3. Predict what happens if HTMLReport did NOT override
//       generate() - then test it.
//  2 MEDIUM:
//    4. Build Notification with send(), and Email/SMS children
//       that override send() differently; loop over an array.
//    5. Build a Reporter with format() + print(); children
//       override only format() (the Example 6 pattern).
//  1 HARD:
//    6. Build a small test-result system: TestResult parent,
//       then PassedResult and FailedResult children that
//       override render() differently; a summary() function
//       accepts an ARRAY of results and renders each - no
//       type checks allowed.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. HTMLReport.generate(data) wraps data in:
//     a) quotes   b) HTML tags   c) borders               -> b
//  2. JSONReport.generate prints:
//     a) raw data   b) an HTML page   c) a JSON-like string -> c
//  3. The loop calls the same r.generate(...) yet gets three
//     formats because of:
//     a) hoisting   b) polymorphism   c) closures          -> b
//  4. If TextReport did NOT override generate(), the loop
//     would print:
//     a) Raw data: ...   b) nothing   c) an error          -> a
//  5. An override whose name is spelled Generate (capital G):
//     a) overrides the parent   b) creates a new method and
//     does NOT override   c) throws an error               -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Reporters: Allure, JUnit XML, HTML and JSON reporters
//    all implement the same write/format contract - the
//    runner stores them in a list and calls the same method
//    on each (this exact file, in production).
//  * Assertion helpers: SoftAssert / HardAssert children of
//    an Assert parent, overriding the same assert method.
//  * Playwright/Cypress page objects: click(), fill() etc.
//    exist on every page object with the same name but
//    page-specific selectors.
//  * Test data serializers: one BaseSerializer with
//    toXML()/toJSON() overridden per child.
//  * Framework architecture: polymorphism keeps the core
//    runner independent of new report formats - the Open/
//    Closed principle every Senior SDET framework relies on.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Parent Report.generate() = the DEFAULT (raw) version.
//  * Children HTMLReport / JSONReport / TextReport OVERRIDE
//    it - same name, same parameter, own body.
//  * The array holds three different child objects; the
//    forEach calls r.generate(...) once per object.
//  * Which method body runs is decided at RUNTIME by the
//    object's own class = polymorphism (dynamic dispatch).
//  * The parent's version still exists; a child without an
//    override uses it; super.generate() calls it explicitly.
//  * An override with a typo in the name silently fails to
//    override (no compiler warning in JS - unlike Java's
//    @Override).
//  * Original file output: HTML line, ---, JSON line, ---,
//    text block, ---.
//  * Real use: HTML/JSON/XML reporters, soft/hard asserts,
//    per-page actions - same method name, different form.
// =============================================================
