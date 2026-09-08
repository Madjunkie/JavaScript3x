// =============================================================
//  TOPIC: GENERIC CLASSES - ONE STORAGE, ANY TYPE (211)
//  A GENERIC CLASS carries a type parameter <T> for its whole
//  lifetime: the type is fixed when the object is CREATED.
//  TestDataStorage<T> is a reusable typed collection: one
//  class definition, but statuscodeStore stores numbers while
//  testNameStore stores strings - and each store can ONLY hold
//  its own type.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

class TestDataStorage<T> {
    private items: T[] = [];
    add(item: T): void {
        this.items.push(item);
    }
    getFirst(): T {
        return this.items[0]!;
    }
    getAll(): T[] {
        return this.items;
    }

    count(): number {
        return this.items.length;
    }
}

let statuscodeStore = new TestDataStorage<number>();
let testNameStore = new TestDataStorage<string>();

statuscodeStore.add(200);
statuscodeStore.add(404);
statuscodeStore.add(500);

testNameStore.add("Login Test");
testNameStore.add("Checkout Test");


console.log("Codes:", statuscodeStore.getAll());
console.log("First code:", statuscodeStore.getFirst());
console.log("Tests:", testNameStore.getAll());
console.log("Test count:", testNameStore.count());

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  class TestDataStorage<T> {
//    - The class is GENERIC: <T> is fixed when an object is
//      created with new TestDataStorage<number>().
//
//  private items: T[] = [];
//    - A PRIVATE array of T. Only the class's own methods can
//      touch items - outside code cannot corrupt the store.
//      Each instance gets its OWN empty array.
//
//  add(item: T): void { this.items.push(item); }
//    - Adds ONE item of type T to the store.
//
//  getFirst(): T { return this.items[0]!; }
//    - Returns the FIRST item (type T).
//    - ! = non-null assertion: silences "possibly undefined"
//      for an empty array. Guard with count() first if the
//      store may be empty.
//
//  getAll(): T[] { return this.items; }
//    - Returns the WHOLE array.
//
//  count(): number { return this.items.length; }
//    - Returns how many items are stored.
//
//  let statuscodeStore = new TestDataStorage<number>();
//    - A store locked to NUMBERS. add("Login Test") here would
//      be a compile error.
//
//  let testNameStore = new TestDataStorage<string>();
//    - A store locked to STRINGS.
//
//  statuscodeStore.add(200); .add(404); .add(500);
//    - Three status codes stored.
//
//  testNameStore.add("Login Test"); .add("Checkout Test");
//    - Two test names stored.
//
//  console.log("Codes:", statuscodeStore.getAll());
//    -> Codes: [ 200, 404, 500 ]
//  console.log("First code:", statuscodeStore.getFirst());
//    -> First code: 200
//  console.log("Tests:", testNameStore.getAll());
//    -> Tests: [ 'Login Test', 'Checkout Test' ]
//  console.log("Test count:", testNameStore.count());
//    -> Test count: 2
//
//  Expected output:
//    Codes: [ 200, 404, 500 ]
//    First code: 200
//    Tests: [ 'Login Test', 'Checkout Test' ]
//    Test count: 2
//
//  WHY GENERIC? Without <T> you would need a NumberStorage
//  class AND a StringStorage class - duplicated logic. One
//  generic class serves every type AND keeps each store
//  type-safe.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A LUNCHBOX with compartments - one box, many uses. Pack it
//  with fruit and it is a fruit box; pack it with sandwiches
//  and it is a sandwich box. You decide what the box holds
//  when you take it.
//  TestDataStorage is the lunchbox: new TestDataStorage
//  <number>() is a "number box"; new TestDataStorage<string>()
//  is a "string box". Same design, different contents - and a
//  fruit box refuses sandwiches.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: a boolean store - storing PASS/FAIL flags from a
// test run
let flagStore = new TestDataStorage<boolean>();
flagStore.add(true);
flagStore.add(false);
flagStore.add(true);
console.log("Flags:", flagStore.getAll());
// -> Flags: [ true, false, true ]
console.log("Flag count:", flagStore.count());
// -> Flag count: 3

// Example 2: a store of OBJECTS - T can be any type, even an
// interface
interface TestCaseInfo {
    name: string;
    priority: number;
}
let caseStore = new TestDataStorage<TestCaseInfo>();
caseStore.add({ name: "login", priority: 1 });
caseStore.add({ name: "checkout", priority: 2 });
console.log("First case:", caseStore.getFirst().name);
// -> First case: login
console.log("All cases:", caseStore.getAll().length);
// -> All cases: 2

// Example 3: reusing the same generic with a DIFFERENT
// interface - zero new class code
interface ApiError {
    code: number;
    message: string;
}
let errorStore = new TestDataStorage<ApiError>();
errorStore.add({ code: 500, message: "Server exploded" });
console.log(errorStore.getFirst().message);
// -> Server exploded

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: the SDET pattern - a generic store for test
// RESULTS that also aggregates
class ResultStore<T extends { status: string }> {
    private results: T[] = [];
    add(result: T): void {
        this.results.push(result);
    }
    getAll(): T[] {
        return this.results;
    }
    passCount(): number {
        return this.results.filter(function (r) {
            return r.status === "PASS";
        }).length;
    }
    failCount(): number {
        return this.results.filter(function (r) {
            return r.status === "FAIL";
        }).length;
    }
}
interface RunResult {
    name: string;
    status: string;
    durationMs: number;
}
let runStore = new ResultStore<RunResult>();
runStore.add({ name: "login", status: "PASS", durationMs: 100 });
runStore.add({ name: "checkout", status: "FAIL", durationMs: 250 });
runStore.add({ name: "signup", status: "PASS", durationMs: 90 });
console.log("Passed:", runStore.passCount());   // -> Passed: 2
console.log("Failed:", runStore.failCount());   // -> Failed: 1
// The constraint <T extends { status: string }> guarantees
// every stored item HAS a status - passCount can rely on it.

// Example 5: two stores side by side - each stays strictly
// typed; mixing them is a compile error
let codeStore = new TestDataStorage<number>();
let nameStore = new TestDataStorage<string>();
codeStore.add(404);
nameStore.add("Not Found");
// codeStore.add("404");
// -> ERROR - string is not assignable to number
// The error is caught at COMPILE time - before any test runs.

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a generic QUEUE used as a test scheduler - test
// cases are enqueued and executed in order. One class powers
// both unit-style tasks and full UI test cases.
class TaskQueue<T> {
    private queue: T[] = [];
    enqueue(task: T): void {
        this.queue.push(task);
    }
    dequeue(): T | undefined {
        return this.queue.shift();
    }
    size(): number {
        return this.queue.length;
    }
    isEmpty(): boolean {
        return this.queue.length === 0;
    }
}
interface Task {
    name: string;
    run(): void;
}
class LoginTask implements Task {
    name: string;
    constructor() {
        this.name = "login-task";
    }
    run(): void {
        console.log("Executing " + this.name);
    }
}
class CheckoutTask implements Task {
    name: string;
    constructor() {
        this.name = "checkout-task";
    }
    run(): void {
        console.log("Executing " + this.name);
    }
}
let queue = new TaskQueue<Task>();
queue.enqueue(new LoginTask());
queue.enqueue(new CheckoutTask());
while (!queue.isEmpty()) {
    const task = queue.dequeue();
    if (task !== undefined) {
        task.run();
    }
}
// -> Executing login-task
// -> Executing checkout-task
// A NUMBER queue would work identically - the class does not
// care what T is.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting <T> when creating the object.
//     new TestDataStorage() makes T default to unknown/any -
//     always write new TestDataStorage<number>().
//  MISTAKE 2: adding the WRONG type to a store.
//     testNameStore.add(200) is a compile error - the store
//     was created for strings. That is the feature, not a bug.
//  MISTAKE 3: calling getFirst() on an EMPTY store.
//     items[0]! returns undefined at runtime - ! only silences
//     the compiler. Check count() first or make the return
//     T | undefined.
//  MISTAKE 4: expecting items to be public.
//     items is private - statuscodeStore.items fails to
//     compile. Use getAll().
//  MISTAKE 5: thinking each instance shares one array.
//     private items: T[] = [] runs PER INSTANCE - every store
//     has its own independent array.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Declare the class generic (class Store<T>) and fix T at
//    creation (new Store<string>()).
//  * Keep the internal array private - expose only add/get
//    methods so the store cannot be corrupted.
//  * Use constraints (<T extends { status: string }>) when
//    methods depend on a property of T.
//  * Return T | undefined (or guard) from getters instead of
//    relying on ! for public APIs.
//  * One generic class beats N copy-pasted typed classes -
//    this is the DRY principle applied to types.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept        | TypeScript                  | Java              |
//  |----------------|-----------------------------|-------------------|
//  | Generic class  | class TestDataStorage<T>    | class TestDataStorage<T> |
//  | Instantiate    | new TestDataStorage<number>() | new TestDataStorage<Integer>() |
//  | Constraint     | <T extends HasStatus>       | <T extends HasStatus> |
//  | Erased         | yes                         | yes (type erasure) |
//
//  Similarities: same class-level <T> syntax; same extends
//  constraints; same compile-time checking; both erase types
//  at runtime.
//  Differences: Java cannot use PRIMITIVES as type arguments
//  (Integer instead of int); TS uses number directly. Java's
//  erasure can cause unchecked casts; TS's is cleaner because
//  types never exist at runtime. Java has built-in generic
//  collections (List<T>, Map<K,V>); TS uses Array<T> plus
//  user classes like this one.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does <T> on a class mean?
//     A: The class is generic - T is the type of item it will
//        store, fixed when an object is created.
//  Q2 (Beginner): What does this file print?
//     A: Codes: [200, 404, 500] / First code: 200 / Tests:
//        ['Login Test', 'Checkout Test'] / Test count: 2.
//  Q3 (Intermediate): Why is `private items` used?
//     A: Encapsulation - outside code can only add/read via
//        the methods, never corrupt the internal array.
//  Q4 (Intermediate): What does getFirst() return for an empty
//     store?
//     A: undefined at runtime (the ! hides the possibility
//        from the compiler). Check count() first.
//  Q5 (Senior SDET): Where do generic classes fit in test
//     frameworks?
//     A: Typed collections everywhere: status-code stores,
//     result aggregators (passCount/failCount), task queues
//     and data providers. One generic ResultStore<T> powers
//     reporting for UI, API and mobile suites - each typed to
//     its own result shape with full compile-time safety.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's four output lines, then run it.
//    2. Create a TestDataStorage<boolean> and add three flags.
//    3. Call count() on statuscodeStore and log the result.
//  2 MEDIUM:
//    4. Add a getLast(): T method (with a guard) to
//       TestDataStorage and test it.
//    5. Build a ResultStore<T> (Example 4) tracking four runs
//       and print pass/fail counts.
//  1 HARD:
//    6. Build the TaskQueue scheduler (Example 6): generic
//       queue, two Task implementations, ordered execution -
//       then extend it with a retryOnce() that re-queues a
//       failed task, still fully typed.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. statuscodeStore can only store:
//     a) strings   b) numbers   c) anything           -> b
//  2. statuscodeStore.getAll() prints:
//     a) [200, 404, 500]   b) 200   c) 3              -> a
//  3. testNameStore.count() prints:
//     a) 2   b) 3   c) undefined                       -> a
//  4. The items array is:
//     a) public   b) private   c) protected            -> b
//  5. testNameStore.add(200) would be:
//     a) fine   b) a compile error   c) a runtime error -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Result aggregation: ResultStore<T> collects run results
//    for reports and pass-rate dashboards.
//  * Test scheduling: TaskQueue<T> orders tests or retries.
//  * Data providers: typed storage of API status codes,
//    credentials, or page objects for data-driven suites.
//  * Parallel runners: per-worker stores (each its own T)
//    keep worker data isolated.
//  * Framework core: generic classes remove copy-paste
//    collection code across every suite type.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * class TestDataStorage<T> - type fixed at creation.
//  * private items: T[] - encapsulated per-instance array.
//  * add / getFirst / getAll / count - typed methods.
//  * Two stores: <number> (codes) and <string> (test names) -
//    wrong-type adds fail to compile.
//  * getFirst() uses ! - guard count() first on empty stores.
//  * Constraints: <T extends { status: string }> for
//    property-dependent logic.
//  * File output: Codes / First code / Tests / Test count.
//  * Real use: result stores, task queues, data providers.
// =============================================================
