// =============================================================
//  TOPIC: MULTIPLE INHERITANCE - WHY IT IS NOT ALLOWED IN
//  JAVASCRIPT (178.js)
//  This file SHOWS the forbidden syntax: one class trying to
//  extend TWO parents at once.
//      class Son extends F1, F2 { }
//  JavaScript does NOT support multiple inheritance. This
//  exact line is a SyntaxError - the file cannot even run.
//  The comments at the bottom hint at the SOLUTION: the
//  Mixin concept. (179.js in this folder demonstrates mixins.)
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class F1{
}
class F2{
}
class Son extends F1, F2{ // class Son extends F1, F2{

}
// Multiple inheritance is not allowed in the case of Javascript. 

// ------ 
// // Mixin concept can help you to perform the multiple inheritance. 


// =============================================================
//  SECTION 1 - WHAT HAPPENS WHEN YOU RUN THIS FILE
//
//  class F1 { }
//    - A parent class with an EMPTY body (a marker class).
//
//  class F2 { }
//    - A second parent class, also empty.
//
//  class Son extends F1, F2 { }   // <-- THE ERROR LINE
//    - The attempt at MULTIPLE inheritance: Son tries to
//      have BOTH F1 and F2 as parents.
//    - JavaScript allows ONLY ONE parent per class
//      (single inheritance), exactly like Java.
//
//  // class Son extends F1, F2{
//    - The teacher's commented-out copy of the same line.
//
//  // Multiple inheritance is not allowed in the case of
//  // Javascript.
//    - The teacher's own conclusion - correct!
//
//  // Mixin concept can help you to perform the multiple
//  // inheritance.
//    - The teacher's hint at the workaround: MIXINS (see
//      179.js in this folder).
//
//  RUNNING THIS FILE (node 178.js) produces:
//    SyntaxError: Unexpected token ','
//    Classes can only extend a single class
//          at <the line: class Son extends F1, F2{}>
//
//  JavaScript REJECTS the file at PARSE time - before a
//  single line executes. The comma after F1 is illegal.
//
//  WHY?
//    * `extends` expects exactly ONE expression (one class).
//    * Two parents would create ambiguity: if F1 and F2 both
//      defined the same method, which version would Son
//      inherit? JavaScript (and Java) answer this by simply
//      forbidding the situation.
//    * Mixins solve it a different way (function-wrapped
//      classes) - see 179.js.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A child can have ONE father and ONE mother... but in the
//  programming "family" a class may only have ONE direct
//  parent. You cannot write "I inherit from F1 AND F2" -
//  the language simply refuses.
//  Why? Imagine both parents give you a rule named the same
//  thing, e.g. both define run(). Which rule would you
//  follow? Instead of guessing, JavaScript says "not
//  allowed" - like a school that forbids a student from
//  belonging to two houses at once.
//  The MIXIN trick is the workaround: instead of one child
//  with two parents, you wrap the parents as layers
//  (F2(F1(Son))) and the child inherits through the layers.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: what IS allowed - single inheritance
class A {
    hello() {
        console.log("Hello from A");
    }
}
class B extends A {          // ONE parent - legal
}
const b = new B();
b.hello();                   // -> Hello from A

// Example 2: extending two classes is a PARSE error - this
// whole block can never run. (Commented out so the file can
// be demonstrated; uncomment to see the SyntaxError.)
// class X1 { }
// class X2 { }
// class Y extends X1, X2 { }   // SyntaxError: Classes can
//                              // only extend a single class

// Example 3: the SAME goal achieved legally - chain one
// parent at a time (multi-level inheritance)
class GrandFather {
    surname() {
        console.log("Surname: Sharma");
    }
}
class Father extends GrandFather {   // legal
}
class Son extends Father {           // legal
}
const son = new Son();
son.surname();                       // -> Surname: Sharma
// =============================================================

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: the closest LEGAL approaches - which one to pick
// Approach A: multi-LEVEL (one chain). Works when the parents
// naturally form a hierarchy (Animal -> Mammal -> Dog).
// Approach B: MIXINS (next example + 179.js). Works when the
// parents are UNRELATED capabilities (Logging, Screenshot).

// Example 5: the comma operator trap - extends (F1, F2) is
// LEGAL SYNTAX but does NOT mean multiple inheritance!
function demoCommaTrap() {
    class M1 {
        tag() {
            return "M1";
        }
    }
    class M2 {
        tag() {
            return "M2";
        }
    }
    // Parentheses make the syntax valid, but the COMMA
    // OPERATOR evaluates F1, throws it away, and keeps ONLY
    // F2 as the parent:
    class Both extends (M1, M2) {
    }
    const obj = new Both();
    console.log(obj instanceof M1);   // -> false (M1 dropped!)
    console.log(obj instanceof M2);   // -> true  (only M2)
    console.log(obj.tag());           // -> M2
}
demoCommaTrap();
// =============================================================

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: the MIXIN solution in minimal form - how two
// "parents" become one class. (179.js in this folder is the
// full SDET version.)
function WalkMixin(Base) {
    return class extends Base {
        walk() {
            console.log("Walking...");
        }
    };
}
function SwimMixin(Base) {
    return class extends Base {
        swim() {
            console.log("Swimming...");
        }
    };
}
class Creature {
}
// Duck gets BOTH capabilities by wrapping twice:
class Duck extends SwimMixin(WalkMixin(Creature)) {
}
const duck = new Duck();
duck.walk();          // -> Walking...
duck.swim();          // -> Swimming...
console.log(duck instanceof Creature);  // -> true
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: writing `extends F1, F2` and expecting it to
//     work.
//     It is a SyntaxError - the file will not even load.
//     JavaScript supports only SINGLE inheritance.
//  MISTAKE 2: "fixing" it with parentheses:
//     extends (F1, F2) - this PARSES but is WRONG: the comma
//     operator keeps only the LAST class (F2). F1 is
//     silently dropped. Never do this.
//  MISTAKE 3: thinking Java allows multiple inheritance
//     either.
//     Java classes also allow ONE parent. Java's
//     `interface` is what adds multi-behaviour - JS has no
//     interface keyword, so it uses mixins instead.
//  MISTAKE 4: assuming you cannot combine two behaviours at
//     all.
//     You can - via mixins (function wrappers), composition
//     (objects inside objects), or multi-level chains.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Accept single inheritance: one parent per class.
//  * When two parents are unrelated CAPABILITIES (logging,
//    screenshots), use MIXINS - one function per capability.
//  * When parents form a natural hierarchy, use a multi-
//    LEVEL chain instead of mixins.
//  * Never use the comma operator trick (extends (A, B)).
//  * Prefer composition (has-a) over inheritance (is-a)
//    when the relationship is not a true "is-a".
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Both languages forbid multiple class inheritance - and
//  both offer a workaround.
//
//  | Concept              | JavaScript        | Java                        |
//  |----------------------|-------------------|-----------------------------|
//  | Multiple class parent| NOT allowed       | NOT allowed                 |
//  | Error for two parents| SyntaxError       | compile error               |
//  | Extra behaviour      | Mixins            | interface                   |
//  | Contract keyword     | none (duck typing)| interface                   |
//  | Example              | LoggerMixin(Base) | class X implements A, B     |
//
//  Similarities: both forbid extending two CLASSES; both
//  solve it with an extra mechanism.
//  Differences: Java's mechanism is `interface` - a class
//  may implement MANY interfaces and the compiler enforces
//  the contracts. JS has NO interfaces; the community uses
//  MIXINS (a function that wraps a class and returns an
//  extended one). Java checks everything at compile time; JS
//  only fails when the file is loaded (SyntaxError) or at
//  runtime.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): Can a JavaScript class extend two classes?
//     A: No. class Son extends F1, F2 is a SyntaxError -
//        JavaScript supports only single inheritance.
//  Q2 (Beginner): What does this file print when run?
//     A: Nothing - it crashes at load with SyntaxError:
//        Unexpected token ',' / Classes can only extend a
//        single class.
//  Q3 (Intermediate): What is the mixin concept?
//     A: A function that takes a class and returns a NEW
//        class extending it, adding one capability. Wrapping
//        twice gives one class two capabilities:
//        SwimMixin(WalkMixin(Base)).
//  Q4 (Intermediate): Why does JavaScript forbid multiple
//     inheritance?
//     A: To avoid ambiguity - if two parents define the same
//        method, the child would not know which to inherit.
//        Single inheritance keeps the rules simple.
//  Q5 (Senior SDET): How do frameworks combine multiple
//     capabilities?
//     A: With mixins - e.g. LoggerMixin and
//        ScreenshotMixin on a base TestCase (see 179.js).
//        This keeps capabilities reusable and testable
//        without the ambiguity of true multiple
//        inheritance.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Run `node 178.js` and read the exact SyntaxError
//       message.
//    2. Explain to yourself why extends F1, F2 is rejected
//       before ANY line runs.
//    3. Build a legal single-inheritance chain A -> B -> C
//       and confirm C can call A's method.
//  2 MEDIUM:
//    4. Write WalkMixin and SwimMixin (Example 6) and give a
//       Robot both abilities.
//    5. Demonstrate the comma-operator trap: extends (M1, M2)
//       and show instanceof results.
//  1 HARD:
//    6. Design a small SDET mixin set: LoggingMixin,
//       RetryMixin and ScreenshotMixin; apply all three to a
//       base TestCase and run a method that uses all three
//       capabilities.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. class Son extends F1, F2 causes:
//     a) a runtime error   b) a SyntaxError at load
//     c) silent inheritance of F2 only                     -> b
//  2. JavaScript allows a class to have:
//     a) any number of parents   b) exactly one parent
//     c) two parents if named                                    -> b
//  3. The suggested workaround in the teacher's comment is:
//     a) interfaces   b) the Mixin concept   c) copying code -> b
//  4. Java's equivalent workaround for extra behaviour is:
//     a) extends A, B   b) interface   c) #include          -> b
//  5. extends (F1, F2) actually makes the child extend:
//     a) F1   b) F2   c) both                               -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Mixins are used in real frameworks to attach
//    cross-cutting capabilities - logging, retries,
//    screenshots, video recording - to base test classes
//    without polluting a single inheritance chain.
//  * Playwright/Cypress plugins and helper objects often
//    follow the same "wrap and extend" idea.
//  * A base TestCase + LoggerMixin + ScreenshotMixin gives
//    every test logging AND screenshots while each mixin
//    stays independently testable.
//  * Understanding the SyntaxError matters in code reviews:
//    a newcomer "fixing" it to extends (A, B) introduces a
//    silent bug (only B is inherited).
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Multiple inheritance (extends F1, F2) is NOT allowed -
//    SyntaxError: Classes can only extend a single class.
//  * The file crashes at PARSE time - no line ever runs.
//  * JS + Java both allow ONE parent per class.
//  * extends (F1, F2) parses but is a TRAP - the comma
//    operator keeps only F2.
//  * The workaround is MIXINS: function(Base) { return
//    class extends Base {...} } - wrap twice for two
//    capabilities.
//  * Java uses `interface`; JS uses mixins + duck typing.
//  * Real use: LoggerMixin / ScreenshotMixin on base test
//    classes (next file: 179.js).
// =============================================================
