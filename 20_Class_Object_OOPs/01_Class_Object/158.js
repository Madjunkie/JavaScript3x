// =============================================================
//  TOPIC: CLASSES & OBJECTS - THE BASICS (158.js)
//  A class is a BLUEPRINT (a recipe). An object is the real
//  thing you build from that blueprint.
//  This file defines a Person class with attributes (#name,
//  #age) and behaviours (eat, sleep), then creates TWO
//  objects: pramod and amit.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Person {
    // Attribute
    #name;
    #age;

    // Behaviour
    eat(){}
    sleep(){}

}

// CAB -> Class has the A, B

const pramod = new Person();
// Object - new Person();
// = Operator
// pramod -> Object Refence



const amit = new Person();

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class Person { ... }
//    - Declares a CLASS named Person - the blueprint.
//    - Classes are NOT hoisted like functions: you must
//      define the class BEFORE creating objects with new.
//
//  // Attribute
//  #name;
//  #age;
//    - ATTRIBUTES (also called fields/properties).
//    - The # prefix makes them PRIVATE fields - they can only
//      be touched INSIDE the class, not from outside.
//    - They are declared but never assigned here, so they
//      start as undefined on each object.
//
//  // Behaviour
//  eat(){}
//  sleep(){}
//    - BEHAVIOURS (methods) - things a Person can DO.
//    - These are empty bodies - the teacher's placeholder.
//      In a real class they would contain logic.
//
//  // CAB -> Class has the A, B
//    - Teacher's memory aid: CAB = Class has the Attributes
//      and Behaviours.
//
//  const pramod = new Person();
//    - `new Person()` CALLS the class to BUILD an object.
//    - `new` does 3 things: creates a fresh empty object,
//      sets its prototype to Person.prototype, and runs the
//      constructor (there is none here, so nothing runs).
//    - pramod is an OBJECT REFERENCE - it points to the
//      object in memory; it is not a copy of the class.
//    - const means pramod cannot be re-assigned to another
//      object (but the object's fields can still change).
//
//  const amit = new Person();
//    - A SECOND, completely SEPARATE object.
//    - pramod and amit are two different boxes, each with
//      its own #name and #age.
//
//  Expected output: NONE - this file only builds objects.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A class is like a BIRTHDAY CAKE RECIPE. The recipe
//  (class) tells you what a cake needs: flour, eggs, sugar
//  (attributes) and steps to bake (behaviours). The recipe
//  itself is NOT a cake. Every time you follow the recipe
//  you get a real cake (object).
//
//  pramod and amit are two separate cakes baked from the
//  SAME Person recipe - same shape, different cakes.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: class with one attribute and one behaviour,
// then build an object and call the behaviour
class Dog {
    name = "Tommy";
    bark() {
        console.log("Woof!");
    }
}
const dog1 = new Dog();
console.log(dog1.name);   // -> Tommy
dog1.bark();              // -> Woof!

// Example 2: two objects from one class are independent
class Counter {
    count = 0;
    increment() {
        this.count = this.count + 1;
    }
}
const c1 = new Counter();
const c2 = new Counter();
c1.increment();
console.log(c1.count);    // -> 1
console.log(c2.count);    // -> 0  (c2 has its OWN count)

// Example 3: object created with new, then a field assigned
class Empty {}
const e = new Empty();
e.something = "added later";
console.log(e.something); // -> added later

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: attributes + behaviours working together
class BankAccount {
    balance = 0;
    deposit(amount) {
        this.balance = this.balance + amount;
    }
    show() {
        console.log("Balance: " + this.balance);
    }
}
const acc = new BankAccount();
acc.deposit(500);
acc.deposit(250);
acc.show();               // -> Balance: 750

// Example 5: `this` means "this object" - same method,
// different objects, different data
class Greeter {
    greet(name) {
        console.log("Hello " + name + "!");
    }
}
const g1 = new Greeter();
const g2 = new Greeter();
g1.greet("Pramod");       // -> Hello Pramod!
g2.greet("Amit");         // -> Hello Amit!

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: private fields + methods that use them
// (a preview of 164_Private_Public.js)
class SecretBox {
    #secret;
    constructor(secretValue) {
        this.#secret = secretValue;
    }
    reveal() {
        console.log("Secret is: " + this.#secret);
    }
}
const box = new SecretBox("s3cr3t");
box.reveal();             // -> Secret is: s3cr3t
// box.#secret;           // ERROR - private, cannot read

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: calling a class without `new`.
//     Wrong:  Person();   // TypeError: Class constructor
//                          Person cannot be invoked without
//                          'new'
//     Right:  new Person();
//  MISTAKE 2: using the class before it is defined.
//     Wrong:  const p = new Person();  // ReferenceError
//             class Person {}
//     Right:  define the class first (classes are NOT
//             hoisted).
//  MISTAKE 3: thinking pramod IS the object.
//     pramod is a REFERENCE (a pointer) to the object.
//     Two references can point to the same object:
//     const x = new Person(); const y = x;  // same object
//  MISTAKE 4: trying to read #name from outside.
//     Wrong:  console.log(pramod.#name);  // SyntaxError
//     Right:  read it through a method inside the class.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Class names start with a CAPITAL letter (Person).
//  * Use # for fields that must stay private.
//  * Keep classes small and focused on ONE responsibility.
//  * Use const for object references you never re-assign.
//  * Define the class before creating objects.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  | Concept        | JavaScript            | Java                       |
//  |----------------|-----------------------|----------------------------|
//  | Blueprint      | class Person {}       | public class Person {}     |
//  | New object     | new Person()          | new Person()               |
//  | Private field  | #name                 | private String name;       |
//  | Method         | eat() {}              | void eat() {}              |
//  | No type        | (dynamic)             | String/age typed           |
//
//  Similarities: same class/new/object idea, same `this`
//  meaning.
//  Differences: Java requires types (private String name),
//  JavaScript is dynamic. Java methods need a return type;
//  JS methods don't. Java fields default to null/0; JS
//  fields default to undefined.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is a class vs an object?
//     A: A class is a blueprint/template; an object is a
//        concrete instance created with new.
//  Q2 (Beginner): What does `new` do?
//     A: Creates a new object, wires it to the class
//        prototype, and runs the constructor.
//  Q3 (Intermediate): What does # mean before a field?
//     A: It makes the field PRIVATE - accessible only inside
//        the class.
//  Q4 (Intermediate): Are classes hoisted?
//     A: No - they live in the temporal dead zone until the
//        definition line runs, unlike function declarations.
//  Q5 (Senior SDET): Why use classes in automation?
//     A: Page Object Model - each page is a class with
//        attributes (locators) and behaviours (actions);
//        tests create page objects and call methods.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a Laptop class with attribute brand and
//       method start(), then build one object and call it.
//    2. Create a Fan class with an on() method that prints
//       "Fan is spinning".
//    3. Create two objects from a Color class and log both.
//  2 MEDIUM:
//    4. Create a Score class with points = 0 and add(n)
//       method; build two objects and add different amounts.
//    5. Create a Robot class with #battery and a charge()
//       method that prints the battery level.
//  1 HARD:
//    6. Create a Person class with #name, #age, a constructor
//       that sets both, and a introduce() method that prints
//       "I am X, Y years old"; build two people and
//       introduce both.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. A class is: a) a blueprint  b) an object  c) a loop
//                                                         -> a
//  2. new Person() creates: a) a copy of the class
//     b) an object  c) a function                          -> b
//  3. pramod and amit are: a) the same object  b) two
//     separate objects  c) classes                         -> b
//  4. #name is: a) public  b) private  c) global           -> b
//  5. Person() without new: a) works  b) TypeError
//     c) creates an object                                 -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Page Object Model: class LoginPage { constructor(page) }
//    with methods fillUsername(), clickLogin().
//  * Test data: class TestDataBuilder builds user payloads.
//  * API clients: class APIClient { get(path) } (see
//    163_IQ.js).
//  * Test runners: class TestRunner with counters (see
//    165_Static.js).
//  * The class gives tests a reusable, readable structure -
//    the same idea as Java Page Objects with PageFactory.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Class = blueprint; object = real instance (new).
//  * #field = private field (inside only).
//  * method() {} = behaviour of the object.
//  * const pramod = new Person(); - pramod is a REFERENCE.
//  * Two new Person() calls = two independent objects.
//  * Classes are NOT hoisted - define before use.
//  * this = the current object.
//  * CAB = Class has Attributes and Behaviours.
//  * Real use: Page Objects, API clients, test builders.
// =============================================================
