// =============================================================
//  TOPIC: STATIC FIELD + STATIC METHOD + `this` (167.js)
//  A Student class with:
//    static collegeName = "PW AT Batch"   (shared constant)
//    static display()                     (class-level method)
//    nsf()                                (instance method)
//  The teaching gem: inside a STATIC method, `this` is the
//  CLASS - so this.name is undefined there (there is no
//  class-level `name`).
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Student {
    static collegeName = "PW AT Batch";

    constructor(name) {
        this.name = name;
    }
    static display() {
        console.log(this.name + " are part of the ", Student.collegeName)
    }
    nsf(){
        console.log(this.name);
    }
}
let amit = new Student("amit");
let miti_jha = new Student("miti_jha");
let sumu = new Student("sumu");
let padmini = new Student("padmini");
console.log(Student.collegeName);
console.log(amit.name);
console.log(miti_jha.name);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  static collegeName = "PW AT Batch";
//    - STATIC field: one shared value on the CLASS.
//    - Read via Student.collegeName (not via objects).
//
//  constructor(name) { this.name = name; }
//    - Instance field: every student object stores its own
//      name.
//
//  static display() {
//      console.log(this.name + " are part of the ",
//                  Student.collegeName)
//  }
//    - STATIC method - it lives on the class.
//    - Inside a static method, `this` is the CLASS itself,
//      NOT an object. The class has no `name` property, so
//      this.name is undefined.
//    - The console.log has TWO arguments: the string
//      "undefined are part of the " and "PW AT Batch".
//      console.log prints them separated by a space.
//    - So display() would print:
//        undefined are part of the  PW AT Batch
//    - display() is never called in this file - but that is
//      what it WOULD print (a subtle `this` gotcha worth an
//      interview question!).
//
//  nsf() { console.log(this.name); }
//    - Non-static function (instance method).
//    - Here `this` IS the object, so amit.nsf() would print
//      "amit". Also never called in this file.
//
//  let amit = new Student("amit");  ... 4 objects
//    - Four students, each with its own name.
//
//  console.log(Student.collegeName);
//    - Reads the static field: -> PW AT Batch
//
//  console.log(amit.name);
//    - Reads an instance field: -> amit
//
//  console.log(miti_jha.name);
//    - -> miti_jha
//
//  Expected output:
//    PW AT Batch
//    amit
//    miti_jha
// =============================================================

// =============================================================
//  SECTION 2 - THE `this` GOTCHA, EXPLAINED
//  In a NORMAL method, this = the object that called it.
//  In a STATIC method, this = the CLASS.
//
//  Student.display()  -> this is Student (the class)
//     this.name       -> undefined (class has no name)
//  amit.nsf()         -> this is amit (the object)
//     this.name       -> "amit" (object has name)
//
//  If the teacher's display() were called, it prints:
//    undefined are part of the  PW AT Batch
//  That is the trick: static methods should use the class
//  name (Student.collegeName) or static fields, NOT this.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: static field read through the class
class School {
    static name = "PW";
}
console.log(School.name);
// -> PW

// Example 2: static method using the CLASS name (correct)
class School2 {
    static name = "PW";
    static show() {
        return "School: " + School2.name;
    }
}
console.log(School2.show());
// -> School: PW

// Example 3: instance method reading its own field
class Person {
    constructor(name) {
        this.name = name;
    }
    introduce() {
        return "Hi, I am " + this.name;
    }
}
const p1 = new Person("Madhu");
console.log(p1.introduce());
// -> Hi, I am Madhu

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: static method with STATIC field - the correct
// version of the teacher's display()
class Batch {
    static batchName = "AT Batch";
    constructor(name) {
        this.name = name;
    }
    static display() {
        console.log(this.batchName + " students are learning JS");
    }
    show() {
        console.log(this.name + " is in " + Batch.batchName);
    }
}
Batch.display();
// -> AT Batch students are learning JS
const b1 = new Batch("amit");
b1.show();
// -> amit is in AT Batch

// Example 5: static method that counts students
class Cohort {
    static count = 0;
    constructor(name) {
        this.name = name;
        Cohort.count++;
    }
    static total() {
        return "Total students: " + Cohort.count;
    }
}
new Cohort("sumu");
new Cohort("padmini");
new Cohort("miti_jha");
console.log(Cohort.total());
// -> Total students: 3

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: static registry - the class keeps a list of
// every object ever created (framework-style bookkeeping)
class TestRegistry {
    static all = [];
    constructor(name) {
        this.name = name;
        TestRegistry.all.push(this);
    }
    static list() {
        let names = "";
        for (let i = 0; i < TestRegistry.all.length; i++) {
            names = names + TestRegistry.all[i].name + " ";
        }
        return names;
    }
}
new TestRegistry("login");
new TestRegistry("signup");
new TestRegistry("checkout");
console.log(TestRegistry.list());
// -> login signup checkout

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: using `this` for static fields in a static
//     method when the field is on the class.
//     this works for statics (this === class), but only if
//     the field is static; this.name fails because name is
//     an INSTANCE field.
//  MISTAKE 2: reading a static field from an object.
//     Wrong:  amit.collegeName;   // undefined
//     Right:  Student.collegeName;
//  MISTAKE 3: calling an instance method as static.
//     Wrong:  Student.nsf();   // TypeError
//     Right:  amit.nsf();
//  MISTAKE 4: expecting display() to know any student.
//     Static methods have no object - they cannot read
//     amit.name unless you pass it as an argument.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Static methods use STATIC fields (this.batchName or
//    ClassName.field) - never instance fields.
//  * Instance methods use instance fields via this.
//  * Read statics with the class name: Student.collegeName.
//  * If a static method needs object data, pass it as a
//    parameter.
//  * Use statics for shared constants and registries.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  | Concept         | JavaScript            | Java                    |
//  |-----------------|-----------------------|-------------------------|
//  | Static field    | static collegeName    | static String college   |
//  | Static method   | static display() {}   | static void display()   |
//  | Instance field  | this.name             | private String name;    |
//  | Instance method | nsf() {}              | void nsf() {}           |
//  | this in static  | the class             | the class (illegal use) |
//
//  Similarities: static = class-level in both; this behaves
//  the same (class in statics, object in instance methods).
//  Differences: Java compiler REJECTS using instance fields
//  in static methods; JS silently gives undefined (the
//  gotcha above). Java needs types; JS is dynamic.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is collegeName?
//     A: A static field - one value shared by the class.
//  Q2 (Beginner): What does amit.name print?
//     A: "amit" - the instance field of that object.
//  Q3 (Intermediate): If display() were called, what prints?
//     A: "undefined are part of the  PW AT Batch" - because
//        this.name is undefined inside a static method.
//  Q4 (Intermediate): What is the difference between this in
//     display() vs nsf()?
//     A: In display() (static) this is the CLASS; in nsf()
//        (instance) this is the OBJECT.
//  Q5 (Senior SDET): Why does Java catch this but JS does
//     not?
//     A: Java's compiler forbids instance access in static
//        context; JS is dynamic and silently yields
//        undefined - so JS needs careful review/testing.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Print sumu.name and padmini.name.
//    2. Read Student.collegeName and print it twice.
//    3. Create a class with a static greeting and call it.
//  2 MEDIUM:
//    4. Fix display() (write your own) so it prints a
//       student's name correctly by taking name as a
//       parameter.
//    5. Add a static studentCount() to Student and print it
//       after creating 4 objects.
//  1 HARD:
//    6. Build a Registry class that stores every object and
//       provides a static find(name) method that returns the
//       matching object - then use it to print one student.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. Student.collegeName prints: a) PW AT Batch  b) amit
//     c) undefined                                    -> a
//  2. amit.name prints: a) PW AT Batch  b) amit
//     c) undefined                                    -> b
//  3. Inside static display(), this is: a) the class
//     b) amit  c) undefined                           -> a
//  4. this.name inside display() is: a) amit  b) undefined
//     c) PW AT Batch                                  -> b
//  5. Student.nsf() would: a) work  b) TypeError
//     c) print amit                                   -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Config classes: static env/baseURL shared by all tests.
//  * Registries: static lists of created page objects/test
//    users for cleanup in afterAll hooks.
//  * Reporters: static counters + static summary methods.
//  * The this-in-static gotcha bites when writing framework
//    utility classes - always use the class name for
//    statics.
//  * Java devs (the learner's background) get compile-time
//    safety; in JS the bug is silent - unit tests catch it.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * static collegeName - class-level, read via Class.name.
//  * this in static method = the CLASS (this.name undefined).
//  * this in instance method = the OBJECT (this.name works).
//  * Static methods cannot see instance fields - pass them
//    as parameters.
//  * Output: PW AT Batch / amit / miti_jha.
//  * Real use: config, registries, reporters, framework
//    utility classes.
// =============================================================
