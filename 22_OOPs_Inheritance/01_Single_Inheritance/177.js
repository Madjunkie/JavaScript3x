// =============================================================
//  TOPIC: SINGLE INHERITANCE - super() IN THE CONSTRUCTOR AND
//  super.method() INSIDE METHODS (177.js)
//  This file shows the FULL mechanics of inheritance:
//    * Dog extends Animal (reuse).
//    * Dog's constructor calls super(name) to run the
//      PARENT constructor first.
//    * Dog adds its OWN field (breed).
//    * Dog adds its OWN method (bark()).
//    * Inside bark(), super.foo() calls a PARENT method.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Animal {
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(this.name + " is eating");
    }
    sleep() {
        console.log(this.name + " is sleeping");
    }
    foo(){
        console.log("Foo Called!");
    }
}
class Dog extends Animal {
    constructor(name, breed) {
        super(name); //. It is used for the parent constructor.
        this.breed = breed;
    }
    bark() {
        super.foo();
        console.log(this.name, " is barking!")
    }
}
let dog = new Dog("Rex", "Labrador");
dog.eat();
dog.sleep();
dog.bark();
console.log(dog.breed);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class Animal { ... }
//    - The PARENT class: name + two actions (eat, sleep) and
//      a helper method foo() that only prints a message.
//
//  constructor(name) { this.name = name; }
//    - Parent constructor: stores the name.
//
//  eat() / sleep()
//    - Print "<name> is eating" / "<name> is sleeping".
//
//  foo() { console.log("Foo Called!"); }
//    - A simple demo method. Its only purpose here is to
//      show HOW a child calls a parent method:
//      super.foo().
//
//  class Dog extends Animal { ... }
//    - Dog is the CHILD of Animal.
//
//  constructor(name, breed) {
//      super(name); //. It is used for the parent constructor.
//      this.breed = breed;
//  }
//    - Dog's OWN constructor takes TWO arguments.
//    - super(name) calls the PARENT constructor with name, so
//      the parent can set this.name. The teacher's comment
//      explains exactly this: "It is used for the parent
//      constructor."
//    - Only AFTER super() may Dog touch this:
//      this.breed = breed stores Dog's OWN extra field.
//    - This is the correct order: parent first, child second.
//
//  bark() {
//      super.foo();
//      console.log(this.name, " is barking!")
//  }
//    - Dog's OWN method. The first line calls the PARENT
//      method foo() through super.foo() -> prints
//      "Foo Called!".
//    - Second line prints the dog's name + " is barking!".
//      Note console.log(this.name, " is barking!") - when you
//      pass TWO arguments to console.log they are joined with
//      a SPACE -> "Rex  is barking!" (two spaces: one from
//      the comma, one from the leading space in the string).
//      Preserved as-is; see Section 6 Mistake 3.
//
//  let dog = new Dog("Rex", "Labrador");
//    - Creates ONE dog: super("Rex") sets name, then breed
//      becomes "Labrador".
//
//  dog.eat();
//    - Inherited from Animal -> "Rex is eating"
//
//  dog.sleep();
//    - Inherited from Animal -> "Rex is sleeping"
//
//  dog.bark();
//    - Dog's own method -> super.foo() prints "Foo Called!",
//      then "Rex  is barking!"
//
//  console.log(dog.breed);
//    - Dog's OWN field -> "Labrador"
//
//  Expected output of the original program:
//    Rex is eating
//    Rex is sleeping
//    Foo Called!
//    Rex  is barking!
//    Labrador
//
//  (Note the DOUBLE space in "Rex  is barking!" - a quirk of
//  passing name and " is barking!" as two console.log
//  arguments. Preserved.)
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A puppy is born from its parents. It inherits eating and
//  sleeping (parent methods) without being taught. But the
//  puppy ALSO learns its own trick (bark), and when it barks
//  it still uses the family helper (super.foo()).
//  super(name) in the constructor = "parent, please set up
//  your part first".
//  super.foo() inside a method = "parent, please do your
//  helper thing now".
//  Inheritance = family: child gets everything, adds its own,
//  and can call home whenever it wants.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: child with no extra fields - the parent
// constructor runs automatically
class Fruit {
    constructor(name) {
        this.name = name;
    }
    describe() {
        console.log("I am a " + this.name);
    }
}
class Apple extends Fruit {
}
const apple = new Apple("Apple");
apple.describe();        // -> I am a Apple (inherited)

// Example 2: child with an extra field - super(name) then own
// field (the 177.js pattern, simplified)
class Vehicle {
    constructor(brand) {
        this.brand = brand;
    }
    honk() {
        console.log(this.brand + " honks!");
    }
}
class Car extends Vehicle {
    constructor(brand, doors) {
        super(brand);
        this.doors = doors;
    }
}
const car = new Car("Honda", 4);
car.honk();              // -> Honda honks! (inherited)
console.log(car.doors);  // -> 4 (own field)

// Example 3: own method that calls a parent method with
// super.method() - the bark() idea
class Employee {
    constructor(name) {
        this.name = name;
    }
    work() {
        console.log(this.name + " is working");
    }
}
class Manager extends Employee {
    constructor(name, teamSize) {
        super(name);
        this.teamSize = teamSize;
    }
    report() {
        super.work();       // parent method first
        console.log(this.name + " manages " + this.teamSize + " people");
    }
}
const m = new Manager("Pramod", 5);
m.report();
// -> Pramod is working
// -> Pramod manages 5 people

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: overriding a parent method while still reusing
// it - super.method() inside the override
class Animal2 {
    constructor(name) {
        this.name = name;
    }
    speak() {
        console.log(this.name + " makes a sound");
    }
}
class Cat2 extends Animal2 {
    speak() {
        super.speak();          // reuse the parent line
        console.log(this.name + " meows");
    }
}
const cat2 = new Cat2("Tom");
cat2.speak();
// -> Tom makes a sound   (from super.speak())
// -> Tom meows           (added by the child)

// Example 5: the parent method needs the child's extra field -
// call super.method() AFTER this.breed is set
class Bird {
    constructor(name) {
        this.name = name;
    }
    fly() {
        console.log(this.name + " flies");
    }
}
class Parrot extends Bird {
    constructor(name, words) {
        super(name);
        this.words = words;
    }
    talk() {
        super.fly();            // uses this.name (set by super)
        console.log(this.name + " says " + this.words);
    }
}
const polly = new Parrot("Polly", "Hello!");
polly.talk();
// -> Polly flies
// -> Polly says Hello!

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: SDET-style - a BaseAPI child that overrides a
// method but reuses the parent's setup with super
class BaseAPI {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }
    request(endpoint) {
        console.log("GET " + this.baseURL + endpoint);
    }
    headers() {
        return { "Content-Type": "application/json" };
    }
}
class AuthAPI extends BaseAPI {
    constructor(baseURL, token) {
        super(baseURL);
        this.token = token;
    }
    // override: add the auth header to the parent's headers
    headers() {
        const base = super.headers();       // reuse parent
        base["Authorization"] = "Bearer " + this.token;
        return base;
    }
    request(endpoint) {
        const h = this.headers();           // calls OVERRIDDEN one
        console.log("GET " + this.baseURL + endpoint + " headers=" + JSON.stringify(h));
    }
}
const api = new AuthAPI("https://api.example.com", "tok_123");
console.log(JSON.stringify(api.headers()));
// -> {"Content-Type":"application/json","Authorization":"Bearer tok_123"}
api.request("/users");
// -> GET https://api.example.com/users headers={"Content-Type":
//    "application/json","Authorization":"Bearer tok_123"}
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: using this BEFORE calling super() in a child
//     constructor.
//     Wrong:  constructor(name, breed) {
//                 this.breed = breed;   // ReferenceError!
//                 super(name);
//             }
//     Right:  constructor(name, breed) {
//                 super(name);          // super FIRST
//                 this.breed = breed;
//             }
//  MISTAKE 2: forgetting super() entirely in a child
//     constructor.
//     Wrong:  constructor(name, breed) {
//                 this.name = name;     // ReferenceError:
//                 this.breed = breed;   // must call super first
//             }
//     Right:  constructor(name, breed) {
//                 super(name);
//                 this.breed = breed;
//             }
//  MISTAKE 3: assuming console.log(this.name, " is barking!")
//     prints one space.
//     Two arguments are joined with a comma-space by
//     console.log, so the string's own leading space creates
//     TWO spaces: "Rex  is barking!". If one space is wanted,
//     use a single template string:
//         console.log(`${this.name} is barking!`);
//  MISTAKE 4: calling super.foo() in a method that is NOT
//     overriding anything.
//     That is still fine - super.foo() simply runs the parent
//     method (as bark() does). super.method() is not limited
//     to overrides.
//  MISTAKE 5: thinking the child CANNOT access inherited
//     fields.
//     dog.name works because super(name) made the PARENT set
//     this.name on the same object - one object holds both
//     the parent's fields and the child's fields.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * In a child constructor ALWAYS call super(...) FIRST -
//    before any this usage.
//  * Use super.method() inside an override when the child
//    wants the parent's behaviour PLUS its own.
//  * Keep the parent constructor responsible for parent
//    fields; keep child fields in the child constructor.
//  * Prefer template strings over multi-argument console.log
//    when spacing matters: `${this.name} is barking!`
//  * When a child truly adds no behaviour, you can skip its
//    constructor and methods entirely (Example 1).
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Dog/Animal maps 1:1 to Java's inheritance.
//
//  | Concept          | JavaScript           | Java                          |
//  |------------------|----------------------|-------------------------------|
//  | Inheritance      | class Dog extends Animal | class Dog extends Animal   |
//  | Parent ctor call | super(name)          | super(name)                   |
//  | Parent method    | super.foo()          | super.foo()                   |
//  | Own field        | this.breed           | private String breed;         |
//  | Object creation  | new Dog("Rex","Lab") | new Dog("Rex","Lab")          |
//
//  Similarities: both use `extends`, both call the parent
//  constructor with super(...), both call parent methods with
//  super.method(), both allow only one parent.
//  Differences: Java REQUIRES super(...) to be the first
//  statement and also allows it to be omitted (implicit) when
//  the child constructor starts with no super call; JS throws
//  a ReferenceError if the child constructor omits super().
//  Java declares typed fields (private String breed); JS just
//  assigns this.breed. Java's super() must appear on the
//  first line; JS only requires it before the first this.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does super(name) do in Dog's
//     constructor?
//     A: It calls Animal's constructor with name, so the
//        parent sets this.name on the dog object.
//  Q2 (Beginner): Where does this.breed get stored?
//     A: In Dog's constructor, after super(name) - it is
//        Dog's OWN extra field.
//  Q3 (Intermediate): What is super.foo() inside bark()?
//     A: A call to the parent's foo() method. The child can
//        call any parent method with super.methodName().
//  Q4 (Intermediate): Why must super() come before this.breed?
//     A: In a derived class, the parent must initialise the
//        object first. Using this before super() throws a
//        ReferenceError.
//  Q5 (Senior SDET): How would you use super.method() in a
//     framework?
//     A: When overriding a base helper (e.g. headers() or
//        waitForLoad()), the child calls super.method() to
//        keep the parent's logic, then adds its own - like
//        AuthAPI adding an Authorization header to the base
//        headers. This makes overrides safe and reusable.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a Book parent (constructor sets title) and a
//       Novel child that adds author via super(title).
//    2. Make a Puppy class extend Animal2 (Example 4) and
//       override speak() calling super.speak() first.
//    3. Run the original 177.js and count the spaces in the
//       barking line - explain why there are two.
//  2 MEDIUM:
//    4. Build Shape (area()) and Rectangle extends Shape with
//       width/height; override area() to return width*height.
//    5. Build a Logger parent (log(msg)) and a TimedLogger
//       child that overrides log() to call super.log() after
//       printing a timestamp.
//  1 HARD:
//    6. Build ApiClient (request with headers) and an
//       AuthenticatedClient that overrides headers() to merge
//       super.headers() with a Bearer token - exactly like
//       Example 6, and test it against two endpoints.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. super(name) in Dog's constructor:
//     a) deletes the name   b) calls the Animal constructor
//     with name   c) creates a second object               -> b
//  2. The order inside Dog's constructor must be:
//     a) this.breed then super   b) super then this.breed
//     c) either order                                        -> b
//  3. super.foo() inside bark() prints:
//     a) Rex is eating   b) Foo Called!   c) an error       -> b
//  4. console.log(this.name, " is barking!") prints:
//     a) Rex is barking!   b) Rex  is barking! (two spaces)
//     c) Rex,is barking!                                     -> b
//  5. dog.eat() works because:
//     a) Dog redefined it   b) Dog inherits it from Animal
//     c) it is global                                        -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Base classes in test frameworks: a BaseTest parent holds
//    beforeEach/afterEach; feature tests extend it and call
//    super hooks.
//  * Playwright/Cypress POM: a BasePage with open(url) and a
//    child that overrides open() to call super.open(url) then
//    wait for its own selector.
//  * API automation: BaseAPI with headers() and an
//    AuthenticatedAPI that overrides headers() using
//    super.headers() + token - the Example 6 pattern in
//    production form.
//  * Fixtures/hooks: child hooks call super.setup() so the
//    shared setup never gets skipped.
//  * Maintainability: parent behaviour changes once; every
//    child that used super.method() inherits the change.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Dog extends Animal = single inheritance (one parent).
//  * Child constructor MUST call super(...) before this.
//  * super(name) = run the parent constructor (sets name).
//  * this.breed = child's own field, set after super().
//  * super.foo() = call a parent method from inside the child.
//  * console.log(a, b) joins arguments with one space each -
//    so "Rex" + " is barking!" gives TWO spaces.
//  * Inherited fields live on the SAME object as the child's
//    fields.
//  * Original file output: Rex is eating / Rex is sleeping /
//    Foo Called! / Rex  is barking! / Labrador.
//  * Real use: base test classes, overridden page open(),
//    auth headers via super.headers().
// =============================================================
