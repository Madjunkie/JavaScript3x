// =============================================================
//  TOPIC: INTERFACE - A SHAPE / CONTRACT FOR OBJECTS (197)
//  An interface describes the SHAPE an object must have: which
//  properties exist and what TYPE each one is. It contains NO
//  values and NO logic - it is only a RULE.
//  Here the User interface says: "any User object MUST have
//  name: string, age: number and email: string".
//  user1, user2 and user3 all follow that exact rule.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

// Abstraction 
// Interface
// ENUms
// Abstract class

interface User {
  name: string;
  age: number;
  email: string;
}


const user1: User = {
    name: "John",
    age :  30,
    email: "abc@gmail.com"
}

const user2: User = {
    name: "John2",
    age : 56,
    email: "abc@gmail.com"
}

const user3: User = {
    name: "John3",
    age : 23,
    email: "abc@gmail.com"
}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  // Abstraction / Interface / ENUms / Abstract class
//    - The teacher's ROADMAP for the whole 26_OOPs_TS_Abstractions
//      chapter. This file covers the FIRST topic: Interface.
//      (Enum = chapter 27, Abstract class = chapter 31.)
//
//  interface User { name: string; age: number; email: string; }
//    - Declares an INTERFACE called User.
//    - It is a CONTRACT: every object typed as User MUST have
//      name (a string), age (a number) and email (a string).
//    - There is NO code inside - no values, no methods. An
//      interface is erased at runtime; it only exists to help
//      the TypeScript compiler CHECK your code.
//
//  const user1: User = { name: "John", age: 30, email: ... };
//  const user2: User = { ... };
//  const user3: User = { ... };
//    - Three SEPARATE objects that all satisfy the SAME
//      contract. Each one is created with the exact properties
//      the interface demands.
//    - The : User annotation tells TypeScript: "this object
//      must match the User shape". If a property were missing
//      or the wrong type, the COMPILER would show an error
//      BEFORE the code ever runs.
//
//  Expected output: NONE - this file only creates objects. No
//  console.log exists, so running it prints nothing.
//
//  WHY INTERFACES EXIST: without a rule, you could write
//  user.age = "thirty" by mistake and nothing would warn you.
//  The interface turns that mistake into a compile-time error.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  Think of a JOB APPLICATION FORM. The form says: "every
//  applicant must fill in Name (text), Age (number) and Email
//  (text)". The form is NOT a person - it is the SHAPE every
//  person must match before they are accepted.
//  interface User is that form. user1/user2/user3 are three
//  applicants who filled the form correctly. If someone
//  submits a form without an email, the office (TypeScript)
//  rejects it immediately.
//  Interface = contract / checklist / blueprint.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: a Product interface - every product must have an
// id, a name and a price
interface Product {
    id: number;
    name: string;
    price: number;
}
const laptop: Product = { id: 1, name: "MacBook", price: 1200 };
const mouse: Product = { id: 2, name: "Mouse", price: 25 };
// const broken: Product = { id: 3 };  // ERROR: name and price
//                                      // are missing

// Example 2: the same interface can describe objects AND
// function parameters - one contract, many uses
function printUser(u: User): void {
    console.log(u.name + " is " + u.age + " years old");
}
printUser(user1);   // -> John is 30 years old
printUser(user2);   // -> John2 is 56 years old
// printUser({ name: "X" });  // ERROR: age and email missing

// Example 3: arrays of interface-typed objects - perfect for
// lists of test data
const users: User[] = [user1, user2, user3];
users.forEach(function (u) {
    console.log(u.email);
});
// -> abc@gmail.com  (printed three times)

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: OPTIONAL properties with ? - a property that may
// or may not be present
interface Employee {
    id: number;
    name: string;
    department: string;
    managerId?: number;   // optional
}
const emp1: Employee = { id: 1, name: "Madhu", department: "QA" };
const emp2: Employee = {
    id: 2,
    name: "Ravi",
    department: "DEV",
    managerId: 1
};
// Both are valid - managerId is optional.

// Example 5: READONLY properties - set once at creation,
// never changed afterwards
interface Account {
    readonly accountNumber: string;
    balance: number;
}
const acc: Account = { accountNumber: "ACC-001", balance: 500 };
acc.balance = 600;              // OK - balance is writable
// acc.accountNumber = "ACC-002"; // ERROR - readonly

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: interface as an SDET API TEST DATA blueprint -
// one ApiUser shape reused across request builders and
// assertions
interface ApiUser {
    id: number;
    name: string;
    email: string;
    role: "admin" | "user";     // union type - only two values
    isActive: boolean;
}
function createApiUser(
    id: number,
    name: string,
    email: string
): ApiUser {
    return {
        id: id,
        name: name,
        email: email,
        role: "user",
        isActive: true
    };
}
function assertUserShape(u: ApiUser): void {
    console.log("id:", u.id);
    console.log("role:", u.role);
    console.log("active:", u.isActive);
}
const newUser = createApiUser(101, "Alice", "alice@test.com");
assertUserShape(newUser);
// -> id: 101
// -> role: user
// -> active: true
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking an interface generates code.
//     Interfaces are ERASED at runtime - they only exist at
//     compile time. No JavaScript is produced for them.
//  MISTAKE 2: putting VALUES inside an interface.
//     interface User { name: "John"; }  // not a value
//     An interface holds TYPES only. A value like "John"
//     belongs in an object or an enum.
//  MISTAKE 3: assigning an object with EXTRA properties to a
//     typed variable.
//     const u: User = { name: "A", age: 1, email: "e",
//                       extra: true };  // ERROR (object literal)
//     Object literals are checked strictly - extra properties
//     are rejected unless spread/assigned indirectly.
//  MISTAKE 4: forgetting a required property.
//     const u: User = { name: "A", age: 1 };  // ERROR
//     Every non-optional property in the interface MUST be
//     present.
//  MISTAKE 5: confusing interface with class.
//     A class creates objects and CAN hold logic; an interface
//     only describes a shape. `new` works on classes, never
//     on interfaces.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Start with an interface when you only need to describe
//    data shape; upgrade to a class when you need behaviour
//    (methods) too.
//  * Name interfaces with a clear noun: User, Product,
//    ApiResponse, TestConfig.
//  * Use ? for truly optional properties and readonly for
//    values that must never change after creation.
//  * Type function parameters and return values with
//    interfaces so mistakes surface at compile time.
//  * Keep interfaces SMALL - one responsibility each. Compose
//    bigger shapes by extending smaller ones.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  JavaScript has NO interfaces at all. TypeScript brings
//  interfaces back - very similar to Java's.
//
//  | Concept        | TypeScript           | Java              |
//  |----------------|----------------------|-------------------|
//  | Declare shape  | interface User {}    | interface User {} |
//  | Optional field | age?: number         | (no direct syntax)|
//  | Readonly field | readonly id: number  | final field       |
//  | Erased at RT?  | YES (types only)     | NO (compiled)     |
//
//  Similarities: both declare a contract of required members;
//  both can be implemented by classes; both support extending
//  another interface.
//  Differences: TypeScript interfaces are ERASED - they produce
//  no code. Java interfaces exist at runtime as real types.
//  TS uses ? for optionality (Java uses Optional or overloads);
//  TS uses readonly (Java uses final). TS interfaces can also
//  type plain object literals and function shapes - Java
//  interfaces only describe classes.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is an interface?
//     A: A TypeScript construct that describes the SHAPE an
//        object must have - which properties and methods, and
//        their types. It contains no implementation.
//  Q2 (Beginner): Does this file print anything?
//     A: No - it only declares an interface and creates three
//        objects. There is no console.log.
//  Q3 (Intermediate): Interface vs type alias - when do you
//     pick an interface?
//     A: Both can describe object shapes. Interfaces support
//        declaration merging and are preferred for object
//        contracts and class implements; type aliases are more
//        flexible for unions, tuples and computed types.
//  Q4 (Intermediate): How do you make a property optional?
//     A: Add a ? after its name: email?: string.
//  Q5 (Senior SDET): Why use interfaces in automation
//     frameworks?
//     A: They become the single source of truth for test data
//        shapes (users, API responses, configs). A TestConfig
//        interface prevents a team member from shipping a
//        config missing baseURL; an ApiResponse interface
//        documents exactly what every endpoint returns.
//        Refactoring a property name then fails at COMPILE
//        time across the whole suite - not at 3am in CI.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Add a fourth user object (user4) that satisfies the
//       User interface and log its name.
//    2. Create an interface Movie (title: string, year:
//       number, rating?: number) and two movie objects.
//    3. Write a function printEmail(u: User) that logs only
//       the email, then call it with user1.
//  2 MEDIUM:
//    4. Create an interface for a test case (id, name,
//       priority, tags?: string[]) and an array of three test
//       cases; loop and print each name + priority.
//    5. Build a createEmployee() factory (like Example 6) that
//       returns an Employee and always sets department.
//  1 HARD:
//    6. Model an API test-data system: interface ApiUser with
//       a role union type, a factory createAdmin(), a
//       validateUser(u) that prints every field, and an array
//       of ApiUser that you loop over - all compile-time
//       checked.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. An interface is best described as:
//     a) a class with methods   b) a shape/contract for
//     objects   c) a runtime object                       -> b
//  2. Which property is REQUIRED by the User interface?
//     a) name   b) age   c) email   d) all of them        -> d
//  3. Running this file prints:
//     a) three user names   b) nothing   c) an error      -> b
//  4. In TypeScript, interfaces at runtime:
//     a) exist as objects   b) are erased   c) become
//     classes                                              -> b
//  5. To make a property optional you write:
//     a) email: string?   b) email?: string
//     c) optional email: string                           -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Test data models: interface User, Order, Product keeps
//    every payload consistent across data builders.
//  * API automation: interface ApiResponse { status, body,
//    headers?, responseTime } documents what every request
//    returns (see 200_API_Response.ts).
//  * Config management: interface TestConfig { browser,
//    headless, baseURL, ... } - the compiler refuses a config
//    missing a required key (see 203_REAL_Config.ts).
//  * Page objects: interface BasePage + LoginPage extends
//    BasePage types the locators every page must expose (see
//    199_Interface_PageObject.ts).
//  * Team scale: when 10 SDETs share a repo, interfaces are
//    the shared dictionary - compile errors replace guesswork.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Interface = a TYPE describing an object's shape.
//  * Contains property names + types ONLY - no values, no
//    logic, no code emitted (erased at compile time).
//  * The User contract: name: string, age: number, email:
//    string - all REQUIRED by default.
//  * user1/user2/user3 are three objects that all match the
//    same User shape.
//  * Optional property: name?: type. Readonly: readonly name.
//  * Object literals are checked strictly (extra properties
//    are errors too).
//  * This file prints nothing - it declares and creates.
//  * Real use: test data, API responses, configs, page
//    objects - compile-time safety for the whole framework.
// =============================================================
