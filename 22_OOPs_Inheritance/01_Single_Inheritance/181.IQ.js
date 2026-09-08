// =============================================================
//  TOPIC: POLYMORPHISM IN PAGE OBJECTS - page.verify() WITH
//  PER-PAGE OVERRIDES (181.IQ.js)
//  BasePage defines verify(). LoginPage, DashboardPage and
//  CartPage each OVERRIDE it with their own checks. The loop
//  calls page.verify() on three DIFFERENT page objects with
//  one line of code - every page verifies ITSELF.
//  This is the Page Object Model (POM) idea: each page knows
//  how to verify its own content.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class BasePage {
    verify() {
        console.log("Verifying base page");
    }
}

class LoginPage extends BasePage {
    verify() {
        console.log("Verify: username field exists");
        console.log("Verify: password field exists");
        console.log("Verify: login button is visible");
    }
}

class DashboardPage extends BasePage {
    verify() {
        console.log("Verify: welcome message shown");
        console.log("Verify: sidebar menu loaded");
    }
}

class CartPage extends BasePage {
    verify() {
        console.log("Verify: cart items displayed");
        console.log("Verify: total price is correct");
    }
}

let pages = [new LoginPage(), new DashboardPage(), new CartPage()];

pages.forEach(function (page) {
    page.verify();
    console.log("---");
});

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class BasePage { verify() { ... } }
//    - The PARENT page class. Default verify() prints
//      "Verifying base page". Every page inherits it; each
//      page below overrides it.
//
//  class LoginPage extends BasePage { verify() { ... } }
//    - Child #1. Overrides verify() to check the LOGIN page:
//      username field, password field, login button.
//
//  class DashboardPage extends BasePage { verify() { ... } }
//    - Child #2. Overrides verify() to check the DASHBOARD:
//      welcome message, sidebar menu.
//
//  class CartPage extends BasePage { verify() { ... } }
//    - Child #3. Overrides verify() to check the CART:
//      items displayed, total price.
//
//  let pages = [new LoginPage(), new DashboardPage(),
//               new CartPage()];
//    - An array holding three DIFFERENT page objects.
//
//  pages.forEach(function (page) {
//      page.verify();
//      console.log("---");
//  });
//    - For each page: call page.verify() (the page's OWN
//      override runs), then print a "---" separator.
//
//  Expected output:
//    Verify: username field exists
//    Verify: password field exists
//    Verify: login button is visible
//    ---
//    Verify: welcome message shown
//    Verify: sidebar menu loaded
//    ---
//    Verify: cart items displayed
//    Verify: total price is correct
//    ---
//
//  The parent's "Verifying base page" NEVER prints - every
//  child overrode verify(). The loop is polymorphic: one
//  call site, three behaviours.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A school has one rule: "every room must be checked before
//  the day ends." The classroom checks desks, the library
//  checks books, the kitchen checks food. Same instruction
//  ("verify your room!"), different checks per room.
//  verify() is that instruction. Each page object checks the
//  things that matter on ITS page - and the loop just says
//  "verify!" to each.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: minimal override - child prints its own line
class BasePage2 {
    verify() {
        console.log("Verifying base page");
    }
}
class AboutPage extends BasePage2 {
    verify() {
        console.log("Verify: about text visible");
    }
}
new AboutPage().verify();
// -> Verify: about text visible

// Example 2: a page WITHOUT an override uses the parent's
// default
class ContactPage extends BasePage2 {
}
new ContactPage().verify();
// -> Verifying base page (inherited default)

// Example 3: two pages, one loop - the 181.IQ pattern in
// miniature
class HomePage extends BasePage2 {
    verify() {
        console.log("Verify: hero banner shown");
    }
}
class SearchPage extends BasePage2 {
    verify() {
        console.log("Verify: search box shown");
    }
}
const mini = [new HomePage(), new SearchPage()];
mini.forEach(function (p) {
    p.verify();
});
// -> Verify: hero banner shown
// -> Verify: search box shown

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: verify() that returns TRUE/FALSE - a real
// assertion-style check instead of only printing
class LoginPage2 extends BasePage2 {
    constructor(usernameVisible, passwordVisible) {
        super();
        this.usernameVisible = usernameVisible;
        this.passwordVisible = passwordVisible;
    }
    verify() {
        if (this.usernameVisible && this.passwordVisible) {
            console.log("Login page OK");
            return true;
        }
        console.log("Login page BROKEN");
        return false;
    }
}
const good = new LoginPage2(true, true);
const bad = new LoginPage2(true, false);
console.log(good.verify());   // -> Login page OK / true
console.log(bad.verify());    // -> Login page BROKEN / false

// Example 5: verify() that reuses the parent via
// super.verify() then adds page checks
class BasePage3 {
    verify() {
        console.log("Verifying base page");
    }
}
class ProfilePage extends BasePage3 {
    verify() {
        super.verify();                       // shared check
        console.log("Verify: profile name shown");
    }
}
new ProfilePage().verify();
// -> Verifying base page
// -> Verify: profile name shown

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: the realistic POM - each page object holds
// locators (strings here) and a verify() that "checks" its
// elements; a spec-like loop verifies an entire flow
class BasePage4 {
    constructor(name) {
        this.name = name;
    }
    open() {
        console.log("OPEN " + this.name);
    }
    verify() {
        console.log("Verifying base page: " + this.name);
    }
}
class LoginPage3 extends BasePage4 {
    constructor() {
        super("Login");
    }
    login(user) {
        console.log("TYPE username=" + user);
        console.log("CLICK login button");
    }
    verify() {
        console.log("CHECK username field");
        console.log("CHECK password field");
        console.log("CHECK login button");
    }
}
class DashboardPage2 extends BasePage4 {
    constructor() {
        super("Dashboard");
    }
    verify() {
        console.log("CHECK welcome message");
        console.log("CHECK sidebar menu");
    }
}
const flow = [new LoginPage3(), new DashboardPage2()];
flow.forEach(function (page) {
    page.open();
    page.verify();
    console.log("---");
});
// -> OPEN Login
// -> CHECK username field
// -> CHECK password field
// -> CHECK login button
// -> ---
// -> OPEN Dashboard
// -> CHECK welcome message
// -> CHECK sidebar menu
// -> ---
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: expecting "Verifying base page" in the output.
//     It never prints - each child OVERRODE verify(), so the
//     parent's version is unused. Only children WITHOUT an
//     override (ContactPage in Example 2) use the default.
//  MISTAKE 2: adding a page class but forgetting to override
//     verify().
//     It silently falls back to "Verifying base page" - the
//     page is never really verified. Always implement
//     verify() for every concrete page.
//  MISTAKE 3: switching on page type in the loop.
//     Weak:  if (page instanceof LoginPage) {...}
//     Clean: page.verify() - each page knows its own checks.
//     Adding a new page needs no loop change.
//  MISTAKE 4: a typo (Verify with capital V) silently breaks
//     the override and the parent's version runs instead.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Give every concrete page object its own verify() that
//    checks THAT page's key elements.
//  * Keep the loop/runner polymorphic: call page.verify(),
//    never inspect the type.
//  * When shared checks exist, call super.verify() inside the
//    override and add page-specific checks after.
//  * Make verify() return true/false (or throw) when the
//    result feeds real assertions - printing alone cannot
//    fail a test.
//  * Model the array after the user journey (login ->
//    dashboard) so a single loop verifies a full flow.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  This is the POM in Java (Selenium) vs JavaScript.
//
//  | Concept          | JavaScript (Playwright)   | Java (Selenium)             |
//  |------------------|----------------------------|-----------------------------|
//  | Base class       | class BasePage             | class BasePage              |
//  | Inheritance      | extends BasePage           | extends BasePage            |
//  | Override         | verify() { ... }           | @Override void verify()     |
//  | Verify elements  | locator.isVisible()        | findElement(...).isDisplayed() |
//  | Collection       | pages.forEach(...)         | for (BasePage p : pages)    |
//
//  Similarities: both build pages as child classes of a
//  base, both override a common verify(), both iterate a
//  list of the base type.
//  Differences: Java declares @Override and the compiler
//  checks the signature; JS has no annotation. Java's Selenium
//  uses findElement(By.x).isDisplayed(); JS Playwright uses
//  locator.isVisible(). Java methods return void or boolean
//  explicitly; JS is untyped.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): pages.forEach calls page.verify() - which
//     verify() runs for the first page?
//     A: LoginPage's own override - the three login checks.
//  Q2 (Beginner): Why does the parent's verify() never print
//     in this file?
//     A: Because every child in the array overrode verify().
//  Q3 (Intermediate): What is the advantage of one
//     page.verify() call over three separate method names?
//     A: The caller (test/loop) stays the same for every
//        page - adding a new page type never changes the
//        loop. That is polymorphism + the Open/Closed
//        principle.
//  Q4 (Intermediate): How would you add a shared check to
//     every page?
//     A: Put it in BasePage.verify() and call
//        super.verify() at the start of each override.
//  Q5 (Senior SDET): How does this pattern appear in a real
//     Playwright/Cypress framework?
//     A: BasePage holds common actions and a generic
//        verify(); each page object overrides verify() with
//        isVisible() checks on its locators. A spec loops
//        through the journey pages and calls verify() on
//        each - failures point at the exact page, and adding
//        a page needs no spec changes.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the exact output (all lines including ---)
//       before running the file.
//    2. Add a PaymentPage class overriding verify() with two
//       checks and add it to the pages array.
//    3. Remove the override from CartPage and predict the
//       new output.
//  2 MEDIUM:
//    4. Rewrite LoginPage2.verify() (Example 4) to return
//       false when the login button is missing too.
//    5. Build a SettingsPage whose verify() calls
//       super.verify() first (Example 5 pattern).
//  1 HARD:
//    6. Build a journey: LoginPage3 -> DashboardPage2 ->
//       a new CartPage2, each with open()/verify(); run the
//       full flow through one loop and count how many pages
//       verified OK.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. The first three printed lines come from:
//     a) BasePage.verify()   b) LoginPage.verify()
//     c) DashboardPage.verify()                            -> b
//  2. "Verifying base page" appears in the output:
//     a) three times   b) once   c) never                  -> c
//  3. After each page's checks, the loop prints:
//     a) nothing   b) ---   c) an error                   -> b
//  4. DashboardPage.verify() checks:
//     a) username/password   b) welcome message + sidebar
//     c) cart items                                         -> b
//  5. Calling page.verify() on different pages is:
//     a) overloading   b) polymorphism   c) recursion      -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright/Cypress/Selenium POM: this exact pattern -
//    BasePage plus per-page verify() using
//    isVisible()/isDisplayed() - is the industry-standard
//    page verification approach.
//  * Page verification in CI: a smoke spec loops over
//    journey pages calling verify(); any page that fails
//    reports exactly which checks broke.
//  * Framework maintainability: locator or check changes
//    stay INSIDE the page object; specs never change.
//  * Multi-page journeys (login -> dashboard -> cart) run
//    through ONE polymorphic loop, mirroring real user
//    flows.
//  * Team scalability: each QA owns a page class; verify()
//    is the shared contract everyone follows.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * BasePage.verify() = default ("Verifying base page").
//  * LoginPage / DashboardPage / CartPage override verify()
//    with page-specific checks.
//  * pages.forEach calls page.verify() + "---" per page.
//  * Each object runs ITS OWN override - the parent's
//    default never prints here.
//  * A page WITHOUT an override would use the default.
//  * super.verify() reuses the parent's checks inside an
//    override.
//  * Original output: three check blocks separated by ---.
//  * Real use: POM page verification in Playwright/Cypress/
//    Selenium - one call site, per-page checks.
// =============================================================
