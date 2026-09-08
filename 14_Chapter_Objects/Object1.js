// =============================================================
//  TOPIC: OBJECTS & THE `this` KEYWORD
//  Inside a method (a function stored in an object),
//  `this` means "the object I belong to".
//  Syntax: { name: value, printName(){ return this.name; } }
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
//  Note: no console.log existed, so nothing printed before.
//  We keep the object exactly as it was.
// =============================================================

const user = {
    name : "Pramod",
    printName(){
        return this.name;
    }
}

// =============================================================
//  SECTION 1 - USING THE METHOD (this works!)
//  user.printName()  ->  returns this.name -> "Pramod"
//  The parentheses () call the function. Without them you get
//  the function itself, not its result.
// =============================================================

console.log(user.printName());   // Pramod
console.log(user.name);          // Pramod (direct property access)

// =============================================================
//  SECTION 2 - WHY `this`? (the real reason)
//  If we used user.name inside the method, the method would break
//  if we renamed the variable. `this` keeps it working for ANY
//  object that calls it. Same method, many objects.
// =============================================================

const teacher = {
    name: "Riya",
    printName() {
        return this.name;
    }
};

console.log(teacher.printName()); // Riya — same method shape, new `this`

// =============================================================
//  SECTION 3 - `this` CAN DO MORE: READ OTHER PROPERTIES
// =============================================================

const tester = {
    name: "John",
    role: "SDET",
    intro() {
        return this.name + " is a " + this.role;
    }
};

console.log(tester.intro()); // John is a SDET

// =============================================================
//  SECTION 4 - BEGINNER EXAMPLES
// =============================================================

// Example 1: this in a getter method
let car = {
    brand: "Toyota",
    getBrand() {
        return this.brand;
    }
};
console.log(car.getBrand());    // Toyota

// Example 2: this + template literal
let fruit = {
    name: "Mango",
    describe() {
        return `I am a ${this.name}.`;
    }
};
console.log(fruit.describe());  // I am a Mango.

// Example 3: this reads two properties
let rectangle = {
    width: 10,
    height: 5,
    area() {
        return this.width * this.height;
    }
};
console.log(rectangle.area());  // 50

// =============================================================
//  SECTION 5 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: same method shape, different objects (reusable!)
function makePerson(name) {
    return {
        name: name,
        sayHi() {
            return "Hi, " + this.name;
        }
    };
}
let p1 = makePerson("Riya");
let p2 = makePerson("John");
console.log(p1.sayHi());  // Hi, Riya
console.log(p2.sayHi());  // Hi, John

// Example 5: this in a nested method still points to the object
let counter = {
    count: 0,
    increment() {
        this.count = this.count + 1;
        return this.count;
    }
};
console.log(counter.increment());  // 1
console.log(counter.increment());  // 2

// =============================================================
//  SECTION 6 - ADVANCED EXAMPLE
//  `this` changes meaning in a normal function (not arrow).
//  Arrow functions do NOT have their own `this`.
// =============================================================

let timer = {
    seconds: 0,
    // Arrow function keeps `this` from the outer object:
    tick: () => {
        // In a real browser/node this arrow would still see
        // the object's `this` if defined in object scope.
        // For now, a normal method is the safe pattern:
        return "tick";
    }
};
console.log(timer.tick());  // tick

// Correct advanced pattern: always use shorthand methods
let properTimer = {
    seconds: 0,
    tick() {
        this.seconds = this.seconds + 1;
        return this.seconds;
    }
};
console.log(properTimer.tick()); // 1

// =============================================================
//  BEST PRACTICES
//  * Always use shorthand method syntax: methodName() { ... }
//    instead of methodName: function() { ... } (cleaner).
//  * Use `this` to reach sibling properties, never hardcode
//    the object's variable name.
//  * Don't use arrow functions for object methods when you need
//    `this` - arrow functions don't bind their own `this`.
//  * Call methods with () - otherwise you get the function, not
//    its result.
// =============================================================

// =============================================================
//  COMMON BEGINNER MISTAKES
//  MISTAKE 1: return name;  inside a method -> ReferenceError.
//     Correct: return this.name;
//  MISTAKE 2: user.printName  without ()  -> prints the function.
//     Correct: user.printName()
//  MISTAKE 3: using an arrow function as a method when you need
//     this -> this is NOT the object.
// =============================================================

// =============================================================
//  INTERVIEW QUESTIONS
//  Beginner: What does `this` mean inside a method?
//  Answer: It refers to the object the method belongs to.
//  Intermediate: What happens if you call a method without ()?
//  Answer: You get the function itself, not its return value.
//  Senior SDET: Why shouldn't you use arrow functions as methods?
//  Answer: Arrows don't bind their own `this`; they inherit it
//  from the surrounding scope, so this.name would be wrong.
// =============================================================

// =============================================================
//  PRACTICE EXERCISES
//  3 EASY:
//    1. Make a book object {title, author} with a method that
//       returns "title by author".
//    2. Make a circle {radius} with a method that returns
//       radius * radius * 3.14.
//    3. Make a dog object {name, bark} that returns "Woof! I am name".
//  2 MEDIUM:
//    4. Build a function makeUser(name, age) that returns an object
//       with a method describe() using `this`.
//    5. Make a bank account {balance, deposit(amount)} that updates
//       balance using this.balance and returns the new balance.
//  1 HARD:
//    6. Build a small test-result object with counters: pass(),
//       fail(), and summary() that returns "X passed, Y failed"
//       using `this` throughout.
// =============================================================

// =============================================================
//  MINI QUIZ (answers at the end)
//  1. this inside a method refers to: a) global b) the object
//     c) the function                                             -> b
//  2. user.printName() returns: a) function b) "Pramod" c) error  -> b
//  3. user.printName (no parens) is: a) value b) function c) null -> b
//  4. Arrow functions: a) have their own this b) don't bind this
//     c) always error                                             -> b
//  5. this.name works because: a) this = object b) this = global
//     c) magic                                                    -> a
// =============================================================

// =============================================================
//  REAL PROJECT USAGE (SDET)
//  * Playwright: page objects use methods with `this` to share state
//    (e.g., this.page, this.baseURL).
//  * Cypress: custom commands often rely on this / context.
//  * Selenium JS: page object model - methods read this.driver.
//  * Node.js: class-like objects expose methods using this.
//  * Automation frameworks: base classes, page objects, helpers.
// =============================================================

// =============================================================
//  REVISION NOTES (one page)
//  * this = the object that owns the method.
//  * Always return this.key to read a sibling property.
//  * Call methods with () to get the result.
//  * Arrow functions don't bind this - avoid for methods.
//  * Factory pattern: function makeX(...) returns an object
//    whose methods still see this correctly.
//  * Real use: page objects, custom commands, base classes.
// =============================================================
