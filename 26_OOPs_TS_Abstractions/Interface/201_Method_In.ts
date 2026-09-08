// =============================================================
//  TOPIC: METHODS INSIDE INTERFACES (201)
//  Interfaces can describe METHODS as well as properties.
//  A method declaration has a NAME, parameter types and a
//  RETURN type - but NO body. The object (or class) that
//  satisfies the interface must provide the real
//  implementation.
//  Here Calculator demands add(a, b): number and subtract(a,
//  b): number - two arithmetic operations that must exist and
//  must return numbers.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

interface Calculator{
    add(a:number,b:number):number;
    subtract(a: number, b: number): number;
}

const calc: Calculator = {
    add: (a,b) => a+b,
    subtract: (a, b) => a - b,
}

const calc2: Calculator = {
    add: (a,b) => a+b,
    subtract: (a, b) => a - b,
}

calc.add(3,4);

interface India{
    standUpNationalAnthem(a:string):string;
}

const vash:India = {
    standUpNationalAnthem: (a) =>  ""
}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  interface Calculator {
//      add(a: number, b: number): number;
//      subtract(a: number, b: number): number;
//  }
//    - Declares TWO method members. The syntax is: name
//      (parameters) : returnType ; - with NO body.
//    - Contract: any Calculator MUST be able to add and
//      subtract, each taking two numbers and returning a
//      number.
//
//  const calc: Calculator = {
//      add: (a, b) => a + b,
//      subtract: (a, b) => a - b
//  }
//    - An object literal that IMPLEMENTS the interface with
//      arrow functions.
//    - TypeScript checks: does the object have add and
//      subtract? Do they accept numbers and return numbers?
//      Yes - the object satisfies the Calculator shape.
//
//  const calc2: Calculator = { ...identical... }
//    - A SECOND, independent calculator object. Both follow
//      the same contract. (In real code the two would usually
//      differ - e.g. one normal, one with logging.)
//
//  calc.add(3, 4);
//    - Calls the method. Result: 7. The RETURN value is not
//      printed - the line computes 7 and discards it, so this
//      produces NO visible output.
//
//  interface India {
//      standUpNationalAnthem(a: string): string;
//  }
//    - A second interface with ONE method: it takes a string
//      and returns a string.
//
//  const vash: India = {
//      standUpNationalAnthem: (a) => ""
//  }
//    - An object whose method returns an EMPTY string ("").
//    - It satisfies the contract (a string -> a string) even
//      though the implementation is only a placeholder.
//
//  Expected output: NOTHING visible. calc.add(3, 4) computes
//  7 but never logs it; nothing else prints. The file is a
//  SHAPE-DEMONSTRATION, not an output-demonstration.
//
//  IMPORTANT: arrow functions inside an object literal do NOT
//  need explicit parameter types here - TypeScript INFERS
//  them from the interface (contextual typing): (a, b) =>
//  a + b already knows a and b are numbers.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A RESTAURANT JOB AD says: "The cook must be able to COOK
//  (food) and SERVE (food to table)." The ad lists the skills
//  but not how to cook - each cook does it in their own way.
//  An interface with methods is that job ad: it lists WHAT
//  must exist (add, subtract) and their inputs/outputs, but
//  the actual steps live in the object or class that takes the
//  job.
//  calc and calc2 are two "cooks" hired for the same job -
//  both can add and subtract; each has its own recipe.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: interface methods are implemented by objects
interface Greeter {
    greet(name: string): string;
}
const englishGreeter: Greeter = {
    greet: (name) => "Hello, " + name + "!"
};
console.log(englishGreeter.greet("Madhu"));
// -> Hello, Madhu!

// Example 2: TWO implementations of the same interface -
// different behaviour, same contract
interface SoundMaker {
    makeSound(): string;
}
const dogSound: SoundMaker = {
    makeSound: () => "Woof!"
};
const catSound: SoundMaker = {
    makeSound: () => "Meow!"
};
console.log(dogSound.makeSound());   // -> Woof!
console.log(catSound.makeSound());   // -> Meow!
// Both satisfy makeSound(): string; each returns its own text.

// Example 3: methods with MORE parameters
interface AreaCalculator {
    area(length: number, width: number): number;
}
const rectArea: AreaCalculator = {
    area: (length, width) => length * width
};
console.log(rectArea.area(4, 5));    // -> 20

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a class implementing an interface with methods -
// the standard way in OOP (compare with the object literal
// style above)
interface Shape {
    area(): number;
    describe(): string;
}
class Circle implements Shape {
    radius: number;
    constructor(radius: number) {
        this.radius = radius;
    }
    area(): number {
        return Math.PI * this.radius * this.radius;
    }
    describe(): string {
        return "Circle with radius " + this.radius;
    }
}
const circle = new Circle(3);
console.log(circle.describe());             // -> Circle with radius 3
console.log(circle.area().toFixed(2));      // -> 28.27

// Example 5: a function typed with a method-interface can
// accept ANY implementation - polymorphism via interfaces
function runCalculator(device: Calculator, x: number, y: number): void {
    console.log(x + " + " + y + " = " + device.add(x, y));
    console.log(x + " - " + y + " = " + device.subtract(x, y));
}
runCalculator(calc, 10, 4);
// -> 10 + 4 = 14
// -> 10 - 4 = 6
runCalculator(calc2, 8, 3);
// -> 8 + 3 = 11
// -> 8 - 3 = 5

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a full SDET pattern - TestExecutor interface with
// methods, implemented by different test TYPE classes, driven
// through ONE polymorphic runner.
interface TestExecutor {
    name: string;
    setup(): void;
    execute(): void;
    teardown(): void;
    summary(): string;
}
class ApiTest implements TestExecutor {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    setup(): void {
        console.log("[API] " + this.name + ": setting token");
    }
    execute(): void {
        console.log("[API] " + this.name + ": sending request");
    }
    teardown(): void {
        console.log("[API] " + this.name + ": clearing token");
    }
    summary(): string {
        return this.name + " PASS";
    }
}
class UiTest implements TestExecutor {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    setup(): void {
        console.log("[UI] " + this.name + ": opening browser");
    }
    execute(): void {
        console.log("[UI] " + this.name + ": clicking through UI");
    }
    teardown(): void {
        console.log("[UI] " + this.name + ": closing browser");
    }
    summary(): string {
        return this.name + " PASS";
    }
}
function runSuite(tests: TestExecutor[]): void {
    tests.forEach(function (t) {
        t.setup();
        t.execute();
        t.teardown();
        console.log("RESULT: " + t.summary());
    });
}
runSuite([
    new ApiTest("get-user"),
    new UiTest("login-flow")
]);
// -> [API] get-user: setting token
// -> [API] get-user: sending request
// -> [API] get-user: clearing token
// -> RESULT: get-user PASS
// -> [UI] login-flow: opening browser
// -> [UI] login-flow: clicking through UI
// -> [UI] login-flow: closing browser
// -> RESULT: login-flow PASS
// The runner only knows the INTERFACE - it does not care
// whether a test is API or UI.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: giving the method a BODY inside the interface.
//     interface Calculator { add(a, b) { return a + b; } }
//     // ERROR - interfaces hold declarations only.
//     Write: add(a: number, b: number): number;
//  MISTAKE 2: forgetting the RETURN TYPE or mismatching it.
//     interface Calculator { add(a, b): string; }  // bad style
//     An implementation returning a number then fails the
//     contract. Declare : number and match it.
//  MISTAKE 3: missing one of the required methods in the
//     implementing object.
//     const c: Calculator = { add: (a, b) => a + b };
//     // ERROR - subtract is missing. Every member declared in
//     // the interface must exist in the implementation.
//  MISTAKE 4: thinking calc.add(3, 4) prints something.
//     It RETURNS 7. Unless you console.log the result, nothing
//     appears - this file deliberately prints nothing.
//  MISTAKE 5: adding EXTRA members to the implementing object
//     literal.
//     const c: Calculator = { add, subtract, multiply }  // ERROR
//     Object literals are strictly checked: extra properties
//     are rejected when typed directly as Calculator.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Declare method interfaces with explicit parameter and
//    return types - that is the whole point of the contract.
//  * Prefer CLASS implements for real behaviour with state;
//    object literals are great for small stateless mocks.
//  * Keep method interfaces SMALL and focused (one job), then
//    compose bigger contracts with extends.
//  * Rely on contextual typing: (a, b) => a + b inside a
//    Calculator object already knows a and b are numbers.
//  * Program against the INTERFACE (runCalculator(calc)) so
//    any future implementation drops in without changes.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept          | TypeScript        | Java             |
//  |------------------|-------------------|------------------|
//  | Method contract  | add(a: number, b: number): number; | int add(int a, int b); |
//  | Implement object | object literal    | anonymous class / lambda |
//  | Implement class  | class X implements Calculator | class X implements Calculator |
//  | Default method   | no                | yes (default)    |
//
//  Similarities: both declare method signatures without
//  bodies; both use `implements` on classes; both allow a
//  variable typed as the interface to hold any implementation.
//  Differences: Java methods in interfaces are implicitly
//  public abstract and can have `default` bodies; TS method
//  declarations are just types. TS can satisfy an interface
//  with a plain OBJECT LITERAL (structural typing) - Java
//  requires a class/anonymous class/lambda. Java overloads
//  methods; TS does not.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does this file's Calculator interface
//     declare?
//     A: Two methods - add(a: number, b: number): number and
//        subtract(a: number, b: number): number - signatures
//        only, no bodies.
//  Q2 (Beginner): Does calc.add(3, 4) print anything?
//     A: No. It returns 7, but the value is never logged.
//  Q3 (Intermediate): How can an object provide the method
//     bodies?
//     A: With arrow-function properties (add: (a, b) => a + b)
//        inside an object literal, or as real methods in a
//        class that `implements` the interface.
//  Q4 (Intermediate): What happens if calc is missing subtract?
//     A: A compile error - the object no longer satisfies the
//        Calculator contract (every declared member is
//        required).
//  Q5 (Senior SDET): Why use method interfaces in test
//     frameworks?
//     A: A TestExecutor interface (setup/execute/teardown/
//     summary) lets ONE runner drive API, UI and mobile test
//     classes uniformly - new test types implement the
//     interface and the runner never changes. Interfaces are
//     the backbone of pluggable framework design.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Add a multiply(a: number, b: number): number method to
//       a new Calculator2 interface and implement it.
//    2. Create an object implementing the India interface that
//       returns a real string like "Anthem of " + a.
//    3. Predict the output of this file, run it, and confirm
//       nothing prints.
//  2 MEDIUM:
//    4. Write a Shape interface (area(): number, describe():
//       string) and implement it with Circle AND Rectangle
//       classes (reuse Example 4's style).
//    5. Build a LoggingCalculator object that satisfies
//       Calculator but logs each call before computing.
//  1 HARD:
//    6. Build the Example 6 TestExecutor framework, add a
//       THIRD class (MobileTest), and prove runSuite() works
//       unchanged - then add a beforeEach-style summary line.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. A method inside an interface:
//     a) has a body   b) has a signature only   c) is private
//                                                       -> b
//  2. calc.add(3, 4) evaluates to:
//     a) nothing   b) 7   c) an error                   -> b
//  3. This file prints:
//     a) 7   b) two lines   c) nothing                  -> c
//  4. If calc lacked subtract, TypeScript would:
//     a) still compile   b) error - contract not met
//     c) warn only                                      -> b
//  5. The arrow (a, b) => a + b knows a and b are numbers
//     because of:
//     a) inference from the interface   b) magic
//     c) explicit annotation in the arrow               -> a
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Framework test bases: TestExecutor-style interfaces make
//    every suite (API/UI/mobile) expose the same lifecycle -
//    runners, reporters and CI hooks treat them identically.
//  * Page objects: interfaces with methods (open(), verify(),
//    fillForm()) let tests drive any page through one type.
//  * API clients: interface ApiClient { get(url): Promise<APIResponse>; post(...): ... } - mock and real clients implement it, so tests swap in fakes without changing call sites.
//  * Assertion helpers: interface Assertable { expectEqual(a, b): void; expectTrue(v): void } - custom reporters plug in.
//  * Design: programming to an interface (not a concrete
//    class) is what makes frameworks extensible.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Interfaces can declare METHODS: name(params): returnType;
//    - signature only, no body.
//  * Calculator demands add() and subtract(), both (number,
//    number) -> number.
//  * Implementations: object literals with arrow functions OR
//    classes using implements.
//  * All declared members are REQUIRED - missing one is a
//    compile error.
//  * Arrow parameters are contextually typed by the interface.
//  * calc.add(3, 4) returns 7 but prints NOTHING - this file
//    has no visible output.
//  * Extra members in a typed object literal are rejected.
//  * Real use: TestExecutor-style contracts -> pluggable test
//    frameworks and mockable API clients.
// =============================================================
