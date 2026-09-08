// =============================================================
//  TOPIC: INTERFACE EXTENDS + PAGE OBJECT SHAPES (199)
//  An interface can EXTEND another interface: the child keeps
//  everything from the parent and ADDS its own properties.
//  This is the Page Object Model (POM) idea in TypeScript:
//  every page has url + title (BasePage), and each specific
//  page ADDS the selectors it needs.
//  LoginPage extends BasePage -> url + title + login
//  selectors. FreeTrailPage extends BasePage -> url + title +
//  its own selectors.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

interface BasePage{
    url: string;
    title: string;
}
interface LoginPage extends BasePage {
    usernameSelector: string;
    passwordSelector: string;
    loginButtonSelector: string;
}
interface FreeTrailPage extends BasePage {
    usernameSelector: string;
    submitButtonSelector: string;
}

let loginPage: LoginPage = {
    url: "/login",
    title: "Login Page",
    usernameSelector: "#username",
    passwordSelector: "#password",
    loginButtonSelector: "#login-btn"
}

let freeTrialPage: FreeTrailPage = {
    url: "/free-trial",
    title: "Free Page",
    usernameSelector: "#username",
    submitButtonSelector: "#submit",
}

console.log("URL:", loginPage.url);
console.log("Title:", loginPage.title);
console.log("Username field:", loginPage.usernameSelector);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  interface BasePage { url: string; title: string; }
//    - The PARENT shape: EVERY page object in this model must
//      have a url and a title. Common to all pages - written
//      ONCE.
//
//  interface LoginPage extends BasePage { ... }
//    - EXTENDS = LoginPage gets url + title FROM BasePage and
//      adds three selector properties of its own.
//    - A LoginPage object is therefore BOTH a LoginPage AND a
//      BasePage: it has FIVE required properties in total.
//
//  interface FreeTrailPage extends BasePage { ... }
//    - A SECOND child of the same parent ("FreeTrail" is the
//      teacher's spelling for "Free Trial" - preserved).
//    - It shares url + title but defines DIFFERENT selectors:
//      no password field (a free-trial signup has none).
//
//  let loginPage: LoginPage = { ...all five properties... };
//    - Object literal that satisfies the FULL LoginPage shape.
//      Missing any of the five -> compile error.
//
//  let freeTrialPage: FreeTrailPage = { ... };
//    - Satisfies FreeTrailPage's four properties.
//
//  console.log("URL:", loginPage.url);
//    -> URL: /login
//  console.log("Title:", loginPage.title);
//    -> Title: Login Page
//  console.log("Username field:", loginPage.usernameSelector);
//    -> Username field: #username
//
//  WHY EXTENDS? Because url + title are declared ONCE in
//  BasePage instead of being repeated in every page interface.
//  Real page objects also ADD METHODS (open(), verify()) - see
//  Section 5.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  Think of a BLANK FORM every page must fill:
//    BasePage form:  url + title.
//  The LOGIN page uses that form and adds three more lines:
//  username, password, login button.
//  The FREE-TRIAL page uses the SAME base form but adds
//  different lines: username + submit button.
//  extends = "I take everything from that form, and I add my
//  own lines on top."
//  All pages share the common part; each page adds only what
//  makes IT special.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: a simple two-level extension - Person -> Employee
interface Person {
    name: string;
    age: number;
}
interface Employee extends Person {
    employeeId: string;
}
const emp: Employee = {
    name: "Madhu",
    age: 30,
    employeeId: "QA-101"
};
console.log(emp.name + " / " + emp.employeeId);
// -> Madhu / QA-101

// Example 2: interfaces can extend MULTIPLE parents (comma-
// separated) - unlike classes, there is no single-parent limit
interface HasId {
    id: number;
}
interface HasTimestamps {
    createdAt: string;
    updatedAt: string;
}
interface ApiEntity extends HasId, HasTimestamps {
    name: string;
}
const entity: ApiEntity = {
    id: 7,
    createdAt: "2026-01-01",
    updatedAt: "2026-02-01",
    name: "user_7"
};
console.log(entity.id + " " + entity.name);
// -> 7 user_7

// Example 3: a deep chain - BasePage -> FormPage -> LoginPage2
interface FormPage extends BasePage {
    submitSelector: string;
}
interface LoginPage2 extends FormPage {
    usernameSelector: string;
}
const lp2: LoginPage2 = {
    url: "/login",
    title: "Login",
    submitSelector: "#submit",
    usernameSelector: "#user"
};
console.log(lp2.url + " | " + lp2.submitSelector);
// -> /login | #submit

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: REUSING one page object interface for multiple
// environments - same shape, different values
const stagingLogin: LoginPage = {
    url: "https://staging.app.com/login",
    title: "Login - Staging",
    usernameSelector: "#username",
    passwordSelector: "#password",
    loginButtonSelector: "#login-btn"
};
const prodLogin: LoginPage = {
    url: "https://app.com/login",
    title: "Login",
    usernameSelector: "#username",
    passwordSelector: "#password",
    loginButtonSelector: "#login-btn"
};
console.log("Staging:", stagingLogin.url);
console.log("Prod:", prodLogin.url);
// -> Staging: https://staging.app.com/login
// -> Prod: https://app.com/login
// One interface guarantees both environments expose the SAME
// five properties - the test code never needs to know which
// environment it is running against.

// Example 5: function parameters typed with the extended
// interface - any BasePage child can be passed in
function printPageInfo(page: BasePage): void {
    console.log("[" + page.title + "] at " + page.url);
}
printPageInfo(loginPage);       // -> [Login Page] at /login
printPageInfo(freeTrialPage);   // -> [Free Page] at /free-trial
// Both children satisfy BasePage, so both are accepted.
// (TypeScript: LoginPage is assignable to BasePage because it
//  has every BasePage property - this is STRUCTURAL typing.)

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: interface + class = the REAL Page Object Model.
// The interface is the CONTRACT; the class supplies behaviour
// (methods). A framework can rely on the contract and call
// open()/verify() on ANY page.
interface PageObject extends BasePage {
    open(): void;
    verify(): void;
}
class LoginPageObject implements PageObject {
    url: string;
    title: string;
    constructor() {
        this.url = "/login";
        this.title = "Login Page";
    }
    open(): void {
        console.log("[OPEN] " + this.url);
    }
    verify(): void {
        console.log("[VERIFY] " + this.title + " displayed");
    }
}
class DashboardPageObject implements PageObject {
    url: string;
    title: string;
    constructor() {
        this.url = "/dashboard";
        this.title = "Dashboard";
    }
    open(): void {
        console.log("[OPEN] " + this.url);
    }
    verify(): void {
        console.log("[VERIFY] " + this.title + " displayed");
    }
}
// polymorphic runner - works with ANY PageObject
function runSmokeTest(page: PageObject): void {
    page.open();
    page.verify();
}
runSmokeTest(new LoginPageObject());
runSmokeTest(new DashboardPageObject());
// -> [OPEN] /login
// -> [VERIFY] Login Page displayed
// -> [OPEN] /dashboard
// -> [VERIFY] Dashboard displayed
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting that the child must ALSO satisfy the
//     parent's properties.
//     const p: LoginPage = { usernameSelector: "#u" }; // ERROR
//     An extended interface requires EVERY property from the
//     whole chain - url + title are still mandatory.
//  MISTAKE 2: thinking extends copies values.
//     Interfaces have no values - extends copies the SHAPE
//     (the property declarations), never data.
//  MISTAKE 3: naming an interface and a class the same and
//     mixing them up.
//     interface LoginPage vs class LoginPage - an interface
//     describes, a class creates. `new` works only on the
//     class.
//  MISTAKE 4: assuming a page interface must match the page
//     class ONE-TO-ONE.
//     A class can implement several interfaces; an interface
//     can be satisfied by a plain object OR a class - the
//     compiler only checks the SHAPE (structural typing).
//  MISTAKE 5: repeating the parent's properties in every child
//     instead of using extends - duplicated declarations drift
//     apart when a property is renamed.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Put COMMON page properties (url, title) in a BasePage
//    interface and extends it in every page interface.
//  * Keep selector naming consistent (#username, #password,
//    #login-btn) so locators are predictable across pages.
//  * Add METHODS to the interface only when you also provide
//    them (class implements) - plain data objects cannot
//    satisfy method members.
//  * Type helper functions with the PARENT interface
//    (printPageInfo(page: BasePage)) so every child works.
//  * Combine interface (contract) + class (behaviour) for the
//    production Page Object Model pattern (Example 6).
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept        | TypeScript          | Java              |
//  |----------------|---------------------|-------------------|
//  | Extend shape   | interface B extends A | interface B extends A |
//  | Multiple       | extends A, C        | extends A, C      |
//  | Class promise  | implements PageObject| implements PageObject |
//  | Structural?    | YES (duck typing)   | NO (nominal)      |
//
//  Similarities: `extends` chains interfaces in both
//  languages; a class uses `implements` to promise an
//  interface; multiple interface inheritance is allowed in
//  both.
//  Differences: Java interfaces are NOMINAL - a class must
//  explicitly say `implements` to be accepted. TypeScript is
//  STRUCTURAL - any object with the right properties satisfies
//  the interface even without the keyword. Java interfaces can
//  contain default/static methods and constants; TS interfaces
//  are erased at runtime and carry types only.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does extends do between interfaces?
//     A: The child interface inherits every property of the
//        parent and can add its own - LoginPage gets url +
//        title from BasePage and adds its selectors.
//  Q2 (Beginner): How many properties must a LoginPage object
//     have?
//     A: Five - url and title (inherited) plus username,
//        password and loginButton selectors (own).
//  Q3 (Intermediate): Can an interface extend multiple
//     interfaces?
//     A: Yes - interface C extends A, B { }. Classes in both
//        TS and Java cannot extend multiple CLASSES, but
//        interfaces compose freely.
//  Q4 (Intermediate): What is structural typing?
//     A: TypeScript checks SHAPES, not names. Any object with
//        url + title is a valid BasePage, even if it never
//        wrote `implements BasePage`. Java would require the
//        explicit keyword.
//  Q5 (Senior SDET): How do you model Page Objects with
//     interfaces?
//     A: BasePage interface (url/title/open/verify) extended
//        by per-page interfaces (selectors), then classes
//        implementing them with real locators/actions. A
//        runner typed with the parent interface accepts ANY
//        page - adding a new page never touches the runner.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Add a ShoppingCartPage interface extending BasePage
//       with a cartItemsSelector and create one object for it.
//    2. Predict the three console.log outputs, then run the
//       file and confirm.
//    3. Create a HomePage interface extending BasePage with a
//       searchSelector property.
//  2 MEDIUM:
//    4. Add a verify() method to a new interface
//       PageWithVerify extends BasePage and implement it with
//       two classes, then run both through one function.
//    5. Write a function acceptBase(page: BasePage) that
//       prints title, and call it with loginPage and
//       freeTrialPage.
//  1 HARD:
//    6. Build a mini framework: BasePage (url, title, open(),
//       verify()) -> LoginPageObject + DashboardPageObject
//       classes, plus a smokeTest(page: BasePage) runner.
//       Then add a THIRD page class and prove the runner needs
//       no changes.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. LoginPage extends BasePage, so LoginPage must have:
//     a) only its three selectors   b) url + title + its three
//     selectors   c) only url + title                   -> b
//  2. freeTrialPage.passwordSelector is:
//     a) "#password"   b) not present   c) "#submit"    -> b
//  3. console.log("Title:", loginPage.title) prints:
//     a) Title: Login Page   b) Title: Free Page
//     c) Title: undefined                                -> a
//  4. An interface can extend:
//     a) one interface only   b) multiple interfaces
//     c) a class only                                    -> b
//  5. The main benefit of BasePage in this file is:
//     a) less duplication of url/title   b) faster runtime
//     c) it creates objects                             -> a
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright/Cypress/Selenium POM: interfaces type every
//    page object - url, title and locator selectors are
//    compile-time-checked, so a renamed selector breaks the
//    build instead of the nightly run.
//  * Multi-environment suites: one LoginPage shape reused for
//    staging/prod configs (Example 4) keeps tests
//    environment-agnostic.
//  * Cross-team contracts: BasePage + children document the
//    app's pages for the whole QA team in one place.
//  * Framework runners: runSmokeTest(page: PageObject) accepts
//    any page - new pages scale the suite with zero runner
//    changes.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * interface Child extends Parent = child shape inherits
//    parent properties + adds its own.
//  * BasePage (url, title) -> LoginPage (+3 selectors) and
//    FreeTrailPage (+2 selectors).
//  * A LoginPage object must provide ALL five properties.
//  * Multiple parents allowed: extends A, B.
//  * Structural typing: any object with url + title is a
//    BasePage - no implements keyword needed for plain data.
//  * File output: URL: /login / Title: Login Page / Username
//    field: #username.
//  * Real use: Page Object Model contracts, environment
//    configs, polymorphic page runners.
// =============================================================
