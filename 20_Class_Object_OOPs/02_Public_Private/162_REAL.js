// =============================================================
//  TOPIC: CLASSES - REAL BROWSER EXAMPLE (162_REAL.js)
//  A Browser class that stores a name, tracks isOpen, and
//  has start/close methods. The original code contains a
//  small BUG (closeBrowser prints the wrong message) which
//  is preserved and explained below - a great lesson in
//  copy-paste bugs.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class Browser {
    constructor(name) {
        this.name = name;
        this.isOpen = true;
        console.log(name + " launched");
    }
    startBrowser() {
        console.log("starting the browser")
    }
    closeBrowser() {
        console.log("starting the browser")
    }
}
let chrome = new Browser("Chrome");
let firefox = new Browser("Firefox");
console.log(chrome.isOpen);
chrome.closeBrowser()
chrome.startBrowser()

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  constructor(name) {
//      this.name = name;
//      this.isOpen = true;
//      console.log(name + " launched");
//  }
//    - Stores the browser name and sets isOpen to true.
//    - Prints "<name> launched" each time an object is made.
//
//  startBrowser() { console.log("starting the browser") }
//    - Behaviour that prints "starting the browser".
//    - NOTE: it does NOT actually set isOpen or use this.
//
//  closeBrowser() { console.log("starting the browser") }
//    - BUG in the original code: it prints "starting the
//      browser" but should print "closing the browser".
//      This is a classic COPY-PASTE bug - the teacher's
//      original is preserved; the AI explanation below shows
//      the corrected version.
//
//  let chrome = new Browser("Chrome");
//  let firefox = new Browser("Firefox");
//    - Two browser objects. Each constructor runs:
//      -> Chrome launched
//      -> Firefox launched
//
//  console.log(chrome.isOpen);
//    - Reads the public field: -> true
//
//  chrome.closeBrowser()
//  chrome.startBrowser()
//    - Both print the SAME message because of the bug:
//      -> starting the browser
//      -> starting the browser
//
//  Expected output:
//    Chrome launched
//    Firefox launched
//    true
//    starting the browser
//    starting the browser
// =============================================================

// =============================================================
//  SECTION 2 - THE BUG, EXPLAINED + CORRECTED VERSION
//
//  ORIGINAL (preserved above):
//    closeBrowser() {
//        console.log("starting the browser")
//    }
//
//  WHAT IT SHOULD DO: print "closing the browser".
//
//  WHY THE ERROR OCCURS: the method body was copied from
//  startBrowser() and the message was never changed.
//
//  CORRECTED VERSION (AI suggestion - do NOT replace the
//  original above):
//    closeBrowser() {
//        console.log("closing the browser");
//        this.isOpen = false;
//    }
//
//  WHY THE CORRECTION WORKS: it prints the right message AND
//  updates isOpen so the object state stays consistent.
//  This is the "state vs behaviour" lesson: methods should
//  change the object's state when the name says so.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: a correct start/close pair with state changes
class Door {
    constructor() {
        this.isOpen = false;
    }
    open() {
        this.isOpen = true;
        console.log("Door opened");
    }
    close() {
        this.isOpen = false;
        console.log("Door closed");
    }
}
const door = new Door();
door.open();             // -> Door opened
console.log(door.isOpen); // -> true
door.close();            // -> Door closed
console.log(door.isOpen); // -> false

// Example 2: methods that use this.name
class Greeter {
    constructor(name) {
        this.name = name;
    }
    sayHello() {
        console.log("Hello from " + this.name);
    }
}
const g1 = new Greeter("Chrome");
const g2 = new Greeter("Firefox");
g1.sayHello();           // -> Hello from Chrome
g2.sayHello();           // -> Hello from Firefox

// Example 3: reading public fields directly
const mini = new Browser("Mini");
// -> Mini launched
console.log(mini.name);  // -> Mini
console.log(mini.isOpen); // -> true

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a method that RETURNS state instead of printing
class Light {
    constructor() {
        this.on = false;
    }
    switchOn() {
        this.on = true;
        return "light is on";
    }
    switchOff() {
        this.on = false;
        return "light is off";
    }
}
const light = new Light();
console.log(light.switchOn());   // -> light is on
console.log(light.switchOff());  // -> light is off

// Example 5: a toggle method - flip the state each call
class Switch {
    constructor() {
        this.state = "off";
    }
    toggle() {
        this.state = (this.state === "off") ? "on" : "off";
        console.log("Switch is " + this.state);
    }
}
const sw = new Switch();
sw.toggle();             // -> Switch is on
sw.toggle();             // -> Switch is off
sw.toggle();             // -> Switch is on

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a browser-like class with a guarded close -
// only closes when it is actually open (the pattern real
// framework code uses)
class ManagedBrowser {
    constructor(name) {
        this.name = name;
        this.isOpen = true;
    }
    start() {
        if (this.isOpen) {
            console.log(this.name + " is already running");
        } else {
            this.isOpen = true;
            console.log(this.name + " started");
        }
    }
    close() {
        if (!this.isOpen) {
            console.log(this.name + " is already closed");
        } else {
            this.isOpen = false;
            console.log(this.name + " closed");
        }
    }
}
const mb = new ManagedBrowser("Chromium");
mb.start();              // -> Chromium is already running
mb.close();              // -> Chromium closed
mb.close();              // -> Chromium is already closed

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: copy-paste method bodies (the teacher's bug).
//     Wrong:  closeBrowser() { console.log("starting...") }
//     Right:  closeBrowser() { console.log("closing...") }
//  MISTAKE 2: methods that print but never update state.
//     closeBrowser() should set isOpen = false too.
//  MISTAKE 3: forgetting parentheses when calling.
//     Wrong:  chrome.closeBrowser;   // nothing happens
//     Right:  chrome.closeBrowser();
//  MISTAKE 4: reading a field before the constructor set it
//     -> undefined.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Methods should match their names (close closes).
//  * Update state inside methods (isOpen = false on close).
//  * Guard against invalid actions (closing twice).
//  * Use `this` to read/write the object's own fields.
//  * Test your methods - the copy-paste bug would be caught
//    by a simple assertion on the console output.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  | Concept        | JavaScript            | Java                    |
//  |----------------|-----------------------|-------------------------|
//  | Class          | class Browser {}      | public class Browser    |
//  | Field          | this.isOpen = true    | private boolean isOpen  |
//  | Method         | closeBrowser() {}     | void closeBrowser() {}  |
//  | State change   | this.isOpen = false   | this.isOpen = false;    |
//  | Print          | console.log(...)      | System.out.println(...) |
//
//  Similarities: fields + methods + this are the same idea.
//  Differences: Java is statically typed (boolean isOpen);
//  JS is dynamic. Java methods must declare return types.
//  Both would suffer the same copy-paste bug - but Java
//  compilers catch some mistakes, JS only at runtime.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does the constructor do?
//     A: Sets name, sets isOpen = true, prints "launched".
//  Q2 (Beginner): What bug is in closeBrowser()?
//     A: It prints "starting the browser" - copy-pasted from
//        startBrowser() and never corrected.
//  Q3 (Intermediate): Why should closeBrowser() set
//     isOpen = false?
//     A: So the object's STATE matches its real behaviour -
//        a closed browser should report isOpen = false.
//  Q4 (Intermediate): What does `this` do in methods?
//     A: Points to the object that called the method, so the
//        method reads/writes THAT object's fields.
//  Q5 (Senior SDET): How do you catch bugs like this in
//     automation?
//     A: Assert on behaviour: after closeBrowser(),
//     expect(chrome.isOpen).toBe(false) - a unit test on the
//     class would fail and expose the bug immediately.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Create a Lamp class with on/off methods that update
//       a state field and print the action.
//    2. Create a Radio class with volume and a louder()
//       method that increases it.
//    3. Build two Browser objects and print both names.
//  2 MEDIUM:
//    4. Fix-style exercise: write your own correct
//       closeBrowser() in a NEW class and verify isOpen
//       flips to false.
//    5. Add a status() method to a class that returns
//       "open"/"closed" based on the state field.
//  1 HARD:
//    6. Create a Tab class with open/close/switchTo methods
//       that track a current tab index and print state after
//       each action.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. closeBrowser() prints: a) closing the browser
//     b) starting the browser  c) nothing                -> b
//  2. chrome.isOpen after the constructor is: a) true
//     b) false  c) undefined                             -> a
//  3. The bug is caused by: a) a typo  b) copy-paste from
//     startBrowser  c) a missing import                   -> b
//  4. Methods should: a) match their name  b) never change
//     state  c) only print                                -> a
//  5. chrome.closeBrowser (no parens) would: a) run it
//     b) do nothing  c) throw                              -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Playwright: browser.newContext() / browser.close() -
//    the SAME start/close state pattern.
//  * Selenium: driver.quit() vs driver.close() - methods
//    that change real state, so correctness matters.
//  * Framework helpers: isOpen guards prevent closing an
//    already-closed browser (ManagedBrowser pattern).
//  * The copy-paste bug teaches WHY assertions on behaviour
//    matter - a flaky close would break whole suites.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Browser class: name + isOpen state, start/close methods.
//  * closeBrowser() has a copy-paste bug (prints "starting")
//    - preserved; corrected version shown in Section 2.
//  * Methods should update state (isOpen = false) and print
//    the right message.
//  * this = the object calling the method.
//  * Guards prevent invalid actions (double close).
//  * Assertions catch state bugs (expect isOpen toBe false).
//  * Real use: Playwright/Selenium browser lifecycle.
// =============================================================
