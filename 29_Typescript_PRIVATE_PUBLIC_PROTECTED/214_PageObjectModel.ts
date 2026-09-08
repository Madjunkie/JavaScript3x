// =============================================================
//  TOPIC: PROTECTED IN THE PAGE OBJECT MODEL (214)
//  The Page Object Model (POM) with visibility: BasePage
//  stores the app URL and offers a PROTECTED navigate()
//  helper. LoginPage extends BasePage and uses navigate()
//  inside its public login() action.
//  protected is the key: navigate() is visible to page
//  SUBCLASSES but hidden from test code - tests can only call
//  the high-level login(), never raw navigation.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class BasePage {
    protected baseURL: string;

    constructor(url: string) {
        this.baseURL = url;
    }
    protected navigate(path: string): void {
        console.log("Navigating to: " + this.baseURL + path);
    }

}
class LoginPage extends BasePage {
    constructor() {
        super("https://app.staging.com");
    }

    login(user: string): void {
        this.navigate("/login");
        console.log("Typing " + user + " into #username");
        console.log("Clicking #login-btn");
    }
}

let page = new LoginPage();
page.login("admin");

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class BasePage {
//    protected baseURL: string;
//    - A PROTECTED field: LoginPage can read it, test code
//      cannot.
//
//    constructor(url: string) { this.baseURL = url; }
//    - Stores the base URL given by the subclass.
//
//    protected navigate(path: string): void {
//        console.log("Navigating to: " + this.baseURL + path);
//    }
//    - A PROTECTED method. It joins the base URL with a path
//      and logs the full address.
//    - Protected = usable inside BasePage AND any subclass
//      (LoginPage) - but NOT by outside test code.
//
//  class LoginPage extends BasePage {
//    - A page subclass. It INHERITS baseURL and navigate().
//
//    constructor() { super("https://app.staging.com"); }
//    - Calls the parent constructor with the app URL - so this
//      page always targets the staging app.
//
//    login(user: string): void {
//        this.navigate("/login");
//        console.log("Typing " + user + " into #username");
//        console.log("Clicking #login-btn");
//    }
//    - The PUBLIC page action: navigate to /login (using the
//      protected helper), type the username, click the button.
//    - Test code calls login("admin") - it never sees
//      navigate() or baseURL directly.
//
//  let page = new LoginPage();
//  page.login("admin");
//    - The test's only contact with the page object.
//
//  Expected output:
//    Navigating to: https://app.staging.com/login
//    Typing admin into #username
//    Clicking #login-btn
//
//  WHY PROTECTED HERE? Encapsulation of the page mechanics:
//    - Test code CANNOT call page.navigate("/admin") and jump
//      wherever it likes (protected -> compile error).
//    - Page subclasses CAN reuse navigate() for their own
//      actions.
//    - The page object stays the single owner of "how to move
//      around the app".
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A RESTAURANT KITCHEN: the kitchen door is marked "STAFF
//  ONLY". Cooks (page subclasses) walk in and out freely.
//  Customers (tests) cannot enter - they order from the menu
//  (public methods) instead.
//  navigate() is the kitchen: LoginPage (the cook) uses it to
//  prepare login(); the test (the customer) only calls
//  login("admin") and never enters the kitchen.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: a second page subclass reusing the SAME protected
// navigate()
class SignupPage extends BasePage {
    constructor() {
        super("https://app.staging.com");
    }
    signUp(email: string): void {
        this.navigate("/signup");
        console.log("Filling email: " + email);
        console.log("Clicking #signup-btn");
    }
}
const signup = new SignupPage();
signup.signUp("qa@test.com");
// -> Navigating to: https://app.staging.com/signup
// -> Filling email: qa@test.com
// -> Clicking #signup-btn
// One protected navigate() serves every page subclass.

// Example 2: protected METHODS can call each other inside the
// hierarchy
class DashboardPage extends BasePage {
    constructor() {
        super("https://app.staging.com");
    }
    protected waitForLoad(): void {
        console.log("Waiting for dashboard widgets");
    }
    openDashboard(): void {
        this.navigate("/dashboard");
        this.waitForLoad();
        console.log("Dashboard ready");
    }
}
const dash = new DashboardPage();
dash.openDashboard();
// -> Navigating to: https://app.staging.com/dashboard
// -> Waiting for dashboard widgets
// -> Dashboard ready

// Example 3: a THREE-level page hierarchy - protected members
// flow down through every level
class AuthenticatedPage extends BasePage {
    protected token: string = "session-token-abc";
    protected attachAuth(): void {
        console.log("Attaching auth token: " + this.token);
    }
}
class ProfilePage extends AuthenticatedPage {
    constructor() {
        super("https://app.staging.com");
    }
    viewProfile(): void {
        this.attachAuth();          // inherited protected
        this.navigate("/profile");  // inherited protected
        console.log("Profile visible");
    }
}
const profile = new ProfilePage();
profile.viewProfile();
// -> Attaching auth token: session-token-abc
// -> Navigating to: https://app.staging.com/profile
// -> Profile visible

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: the VISIBILITY RULES in action - what compiles
// and what does not
class PublicPage extends BasePage {
    constructor() {
        super("https://app.staging.com");
    }
    showWhatIcanUse(): void {
        console.log("baseURL (protected): " + this.baseURL);
        this.navigate("/anything");   // protected - allowed
    }
}
const publicPage = new PublicPage();
publicPage.showWhatIcanUse();
// -> baseURL (protected): https://app.staging.com
// -> Navigating to: https://app.staging.com/anything
// publicPage.navigate("/x");
// -> ERROR - protected: only visible inside the class and
//    its subclasses, NOT from the test level.
// publicPage.baseURL;
// -> ERROR - protected field, same reason.

// Example 5: page objects that return OTHER page objects -
// the fluent POM style (login leads to a dashboard)
class HomePage extends BasePage {
    constructor() {
        super("https://app.staging.com");
    }
    goToLogin(): LoginPage {
        this.navigate("/");
        console.log("Opening home page");
        return new LoginPage();
    }
}
const home = new HomePage();
const loginPage = home.goToLogin();
loginPage.login("qa_user");
// -> Navigating to: https://app.staging.com/
// -> Opening home page
// -> Navigating to: https://app.staging.com/login
// -> Typing qa_user into #username
// -> Clicking #login-btn
// Each page only exposes its OWN actions publicly; navigation
// stays protected inside the page classes.

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a small typed POM FRAMEWORK - a base page with
// protected helpers, three page subclasses, and a test flow
// that only ever touches public actions.
class BaseAppPage {
    protected baseURL: string;
    protected pageName: string;
    constructor(baseURL: string, pageName: string) {
        this.baseURL = baseURL;
        this.pageName = pageName;
    }
    protected navigate(path: string): void {
        console.log("[NAV] " + this.baseURL + path);
    }
    protected verifyLoaded(): void {
        console.log("[VERIFY] " + this.pageName + " is displayed");
    }
    public open(path: string): void {
        this.navigate(path);
        this.verifyLoaded();
    }
}
class LoginAppPage extends BaseAppPage {
    constructor() {
        super("https://app.staging.com", "Login Page");
    }
    public loginAs(user: string): void {
        this.open("/login");            // public parent method
        console.log("[ACTION] type " + user + " in #username");
        console.log("[ACTION] click #login-btn");
    }
}
class CartAppPage extends BaseAppPage {
    constructor() {
        super("https://app.staging.com", "Cart Page");
    }
    public addItem(item: string): void {
        this.open("/cart");
        console.log("[ACTION] add " + item);
    }
}
// The TEST only calls public methods - it never navigates
// itself:
const loginApp = new LoginAppPage();
loginApp.loginAs("admin");
// -> [NAV] https://app.staging.com/login
// -> [VERIFY] Login Page is displayed
// -> [ACTION] type admin in #username
// -> [ACTION] click #login-btn
const cartApp = new CartAppPage();
cartApp.addItem("Laptop");
// -> [NAV] https://app.staging.com/cart
// -> [VERIFY] Cart Page is displayed
// -> [ACTION] add Laptop
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: calling navigate() from TEST code.
//     page.navigate("/admin") is a compile error - protected
//     methods exist for page subclasses, not tests.
//  MISTAKE 2: marking everything public for convenience.
//     If tests can navigate anywhere, page objects lose their
//     value - keep mechanics protected, actions public.
//  MISTAKE 3: forgetting super(url) in the subclass
//     constructor.
//     A subclass constructor MUST call super() before using
//     this - LoginPage needs super("https://app.staging.com").
//  MISTAKE 4: thinking protected fields are private.
//     baseURL is readable by any SUBCLASS (and here, shown via
//     a method) - protected is not private.
//  MISTAKE 5: duplicating navigate() in every page instead of
//     inheriting it once from BasePage.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Keep navigation and low-level waits PROTECTED in the base
//    page; expose only business actions (login, signUp,
//    addItem) as public.
//  * Store the environment URL in the BASE page constructor;
//    subclasses pass their own via super().
//  * Let pages return the NEXT page object for fluent test
//    flows (login() -> DashboardPage).
//  * One base page per app; page subclasses add only their own
//    selectors/actions.
//  * Tests should read like business steps, never like
//    browser mechanics - protected makes that structural.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  The POM pattern is identical in Java Selenium.
//
//  | Concept        | TypeScript/Playwright  | Java Selenium       |
//  |----------------|------------------------|---------------------|
//  | Base page      | class BasePage         | class BasePage      |
//  | Protected nav  | protected navigate()   | protected void navigate() |
//  | Page class     | class LoginPage extends BasePage | class LoginPage extends BasePage |
//  | Locators       | selectors in methods   | @FindBy annotations |
//
//  Similarities: protected/public semantics are the same;
//  page classes extend a base; tests call only public actions.
//  Differences: Java fields are private by convention with
//  @FindBy locators injected by PageFactory; TS pages usually
//  hold locator strings and call Playwright APIs. Java is
//  runtime-enforced; TS modifiers are compile-time only.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): Why is navigate() protected?
//     A: So page SUBCLASSES can reuse it, but test code
//        cannot call raw navigation - the page object keeps
//        control of how pages are reached.
//  Q2 (Beginner): What does page.login("admin") print?
//     A: Navigating to: https://app.staging.com/login / Typing
//        admin into #username / Clicking #login-btn.
//  Q3 (Intermediate): What happens if test code calls
//     page.navigate("/x")?
//     A: A compile error - protected members are only visible
//        inside the class and its subclasses.
//  Q4 (Intermediate): Why does LoginPage call super("https://
//     app.staging.com")?
//     A: To run BasePage's constructor, storing the URL in the
//        protected baseURL field before LoginPage uses it.
//  Q5 (Senior SDET): How does the POM + visibility scale a
//     framework?
//     A: Base page owns navigation/verification (protected);
//     page classes own actions (public). When the app URL
//     changes, edit ONE base page; when navigation rules
//     change, tests are untouched. Protected mechanics make
//     the framework impossible to misuse from tests.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's three output lines, then run it.
//    2. Add a CheckoutPage extending BasePage with a
//       checkout() action using navigate().
//    3. Try page.navigate("/x") outside the class in a
//       comment - note the compile error.
//  2 MEDIUM:
//    4. Add a protected waitForLoad() to BasePage and call it
//       from LoginPage.login().
//    5. Build the fluent HomePage -> LoginPage flow (Example
//       5) and extend it with a DashboardPage.
//  1 HARD:
//    6. Build the full POM framework (Example 6): BaseAppPage
//       with protected navigate/verify, three page subclasses,
//       a fluent flow (Home -> Login -> Dashboard), and a test
//       script that uses ONLY public actions - then change the
//       base URL in ONE place and confirm all pages follow.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. navigate() is protected so that:
//     a) nobody can use it   b) page subclasses can reuse it,
//     but tests cannot   c) only LoginPage can use it   -> b
//  2. The test calls:
//     a) page.navigate("/login")   b) page.login("admin")
//     c) page.baseURL                                      -> b
//  3. login("admin") prints:
//     a) three lines   b) one line   c) nothing         -> a
//  4. LoginPage's constructor calls super() to:
//     a) create a new page   b) store the base URL in the
//     parent   c) log in                                  -> b
//  5. Calling page.navigate() from test code gives:
//     a) a runtime error   b) a compile error   c) success -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright/Cypress/Selenium POM: base page classes with
//    protected navigation/waits; page subclasses expose
//    actions; specs call only actions.
//  * Multi-environment: baseURL set once in the base page
//    constructor (per environment) - all pages inherit it.
//  * Fluent flows: pages returning the next page object make
//    specs readable and type-safe.
//  * Team scale: protected mechanics prevent 20 engineers from
//    writing 20 different navigation styles.
//  * Maintenance: app changes touch ONE page class, not every
//    spec.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * POM + visibility: protected mechanics, public actions.
//  * BasePage: protected baseURL + protected navigate().
//  * LoginPage extends BasePage; login() uses this.navigate()
//    and prints typing/clicking steps.
//  * super(url) stores the app URL in the parent.
//  * Tests can ONLY call public actions - protected members
//    are compile errors outside the hierarchy.
//  * File output: Navigating to: https://app.staging.com/login
//    / Typing admin into #username / Clicking #login-btn.
//  * Real use: Playwright/Cypress/Selenium page objects,
//    fluent flows, multi-env base URLs.
// =============================================================
