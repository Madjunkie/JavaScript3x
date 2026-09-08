// =============================================================
//  TOPIC: INTERFACE MISCELLANEOUS - INDEX SIGNATURES (205)
//  An INDEX SIGNATURE lets an interface describe objects whose
//  KEYS are not known in advance: "every key is a string, and
//  every VALUE is a string". The dictionary can then hold any
//  number of word -> meaning pairs (or selector -> locator,
//  header -> value...) while TypeScript still checks the
//  VALUES' type.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

interface StringDictionary {
    [key: string]: string;
}

const dict: StringDictionary = {
    hello: "world",
    foo: "bar"
};

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  interface StringDictionary {
//      [key: string]: string;
//  }
//    - An INDEX SIGNATURE. The syntax [key: string] means:
//      "this object may have ANY number of properties; every
//      property NAME (key) is a string and every property
//      VALUE is also a string."
//    - It is like saying: this is a dictionary of string ->
//      string pairs, and I do not need to list every key in
//      advance.
//
//  const dict: StringDictionary = {
//      hello: "world",
//      foo: "bar"
//  };
//    - A real dictionary with TWO entries.
//    - Keys: "hello" and "foo" (strings). Values: "world" and
//      "bar" (strings) - both match the signature.
//
//  Expected output: NONE - the object is only CREATED; nothing
//  is logged or read. Running the file prints nothing.
//
//  WHY USEFUL: dictionaries, lookup tables, maps of selectors
//  to locators, HTTP header maps, translation tables - all
//  cases where keys are dynamic but values have one type.
//  TypeScript still catches mistakes like
//  dict.count = 5 (number value) or reading a key that is
//  not a string.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A SCHOOL LOCKER ROOM: each locker has a NAME tag (string)
//  and inside sits ONE kind of item (string) - a book label.
//  You do not know every locker's name in advance, but you DO
//  know: every tag is text and every item inside is text.
//  The index signature says exactly that: "keys are strings,
//  values are strings - fill in as many as you like."
//  hello -> world and foo -> bar are two lockers in the room.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: READING from the teacher's dictionary
console.log(dict.hello);        // -> world
console.log(dict["foo"]);       // -> bar
console.log(dict.missingKey);   // -> undefined (no error -
                                //   any string key is allowed)

// Example 2: adding and updating entries at runtime - the
// whole point of a dictionary
const phoneBook: StringDictionary = {
    madhu: "123-4567"
};
phoneBook.ravi = "765-4321";        // add a new entry
phoneBook.madhu = "111-2222";       // update an existing one
console.log(phoneBook.madhu);       // -> 111-2222
console.log(phoneBook.ravi);        // -> 765-4321
// phoneBook.count = 3;              // ERROR - value must be a
//                                    // string, 3 is a number

// Example 3: an EMPTY dictionary is valid too - entries can
// be added later
const headers: StringDictionary = {};
headers["content-type"] = "application/json";
headers.authorization = "Bearer abc123";
console.log(headers["content-type"]);   // -> application/json

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: the SDET use - a map of friendly names to CSS
// selectors, filled from a config
interface SelectorMap {
    [pageName: string]: string;
}
const selectors: SelectorMap = {
    loginUsername: "#username",
    loginPassword: "#password",
    loginButton: "#login-btn"
};
selectors.errorBanner = ".error-banner";    // add more later
function getSelector(name: string): string {
    const found = selectors[name];
    return found === undefined ? "(not found)" : found;
}
console.log(getSelector("loginButton"));    // -> #login-btn
console.log(getSelector("nope"));           // -> (not found)

// Example 5: interface COMBINING index signature + fixed
// members - required keys plus any extras
interface ConfigMap {
    env: string;              // fixed, required
    [extraKey: string]: string;
}
const config: ConfigMap = {
    env: "staging",           // required member present
    baseURL: "https://staging.app.com",   // extra - allowed
    browser: "Chrome"         // extra - allowed
};
console.log(config.env);           // -> staging
console.log(config.baseURL);       // -> https://staging.app.com
// NOTE: when an index signature exists, every FIXED member's
// value type must be assignable to the index type too (here
// env: string fits [key: string]: string).

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a typed HTTP HEADER BUILDER for API automation -
// accumulate headers, then reuse the map for requests and
// assertions
interface HttpHeaders {
    [headerName: string]: string;
}
class RequestBuilder {
    private headers: HttpHeaders = {};
    setHeader(name: string, value: string): this {
        this.headers[name] = value;
        return this;                     // fluent chaining
    }
    setAuth(token: string): this {
        this.headers["authorization"] = "Bearer " + token;
        return this;
    }
    build(): HttpHeaders {
        return { ...this.headers };
    }
}
const request = new RequestBuilder()
    .setHeader("content-type", "application/json")
    .setHeader("accept", "application/json")
    .setAuth("tok_123")
    .build();
console.log(request["content-type"]);    // -> application/json
console.log(request.authorization);      // -> Bearer tok_123
const headerNames = Object.keys(request);
console.log(headerNames);
// -> [ 'content-type', 'accept', 'authorization' ]
// The index signature lets the builder store ANY header while
// guaranteeing every value is a string.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: using a NUMBER value in a string dictionary.
//     dict.count = 3;   // ERROR - index signature says every
//     value is a string. If you need numbers too, widen the
//     signature: [key: string]: string | number.
//  MISTAKE 2: expecting a compile error for ANY unknown key.
//     dict.missingKey compiles and returns undefined - that
//     is the trade-off of dynamic keys. Guard reads with a
//     check or use Map + .get() for stricter lookups.
//  MISTAKE 3: adding a fixed member whose type conflicts with
//     the index type.
//     interface X { count: number; [k: string]: string; }
//     // ERROR - count: number is not assignable to string
//     // values. Widen the index to string | number.
//  MISTAKE 4: thinking an index signature is a Map.
//     It types a PLAIN OBJECT. JavaScript Map offers ordered,
//     any-key entries with .get/.set; use Map when you need
//     those guarantees.
//  MISTAKE 5: forgetting this file prints nothing.
//     dict is created but never logged - no output from the
//     teacher code (the examples above print).
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Use index signatures ONLY when keys are genuinely
//    dynamic (headers, translations, selector maps).
//  * When the set of keys IS known, list them as fixed members
//    - you keep autocomplete and typo checking.
//  * Keep values tightly typed; widen the union
//    (string | number) only when truly needed.
//  * Guard reads of possibly-missing keys (return undefined or
//    a fallback) - the signature does not protect you there.
//  * Prefer a Map when you need iteration order, .size or
//    non-string keys.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  The closest Java idea is Map<String, String> (or HashMap).
//
//  | Concept        | TypeScript            | Java              |
//  |----------------|-----------------------|-------------------|
//  | Key->value     | { [key: string]: string } | Map<String, String> |
//  | Add entry      | dict.a = "b"          | map.put("a","b")  |
//  | Read           | dict.a                | map.get("a")      |
//  | Missing key    | undefined             | null              |
//
//  Similarities: both model string -> string lookup tables;
//  both allow dynamic keys; both are used for headers, configs
//  and translations.
//  Differences: an index-signature object is a PLAIN OBJECT
//  (property syntax, no methods); Java Map is an interface
//  with put/get/size/iteration and can hold any object keys.
//  Java Map.get returns null for missing keys; TS returns
//  undefined. Java is nominal (HashMap implements Map); TS is
//  structural - any matching object satisfies the signature.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does [key: string]: string mean?
//     A: An index signature - the object may have any number
//        of properties; every key is a string and every value
//        is a string.
//  Q2 (Beginner): Does the teacher code print anything?
//     A: No - dict is created but never logged.
//  Q3 (Intermediate): What happens when you read a key that
//     does not exist?
//     A: No compile error - any string key is allowed by the
//        signature. The value is undefined at runtime.
//  Q4 (Intermediate): Can fixed members coexist with an index
//     signature?
//     A: Yes - interface ConfigMap { env: string; [key:
//        string]: string; } - but every fixed member's type
//        must be assignable to the index value type.
//  Q5 (Senior SDET): Where do index signatures shine in
//     automation?
//     A: HTTP header builders, selector/locator maps keyed by
//     page or element name, environment-variable bags, dynamic
//     query params and translation files. They give dynamic
//     flexibility while keeping the VALUE type compile-checked
//     - typos become errors, not silent undefined bugs (when
//     guarded).
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict this file's output (nothing!), then run it.
//    2. Add two more entries to dict (e.g. js: "typescript")
//       and log them.
//    3. Build a StringDictionary of 3 country codes and log
//       one value.
//  2 MEDIUM:
//    4. Extend Example 4's SelectorMap with two more selectors
//       and a lookup helper that returns a fallback.
//    5. Create interface EnvVars { [name: string]: string }
//       and read a process-style env object with a default.
//  1 HARD:
//    6. Build the Example 6 RequestBuilder, add a
//       removeHeader(name) method, and write an assertion
//       helper that verifies all header values are strings -
//       then chain three requests with different headers.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. [key: string]: string describes:
//     a) an array   b) an object with dynamic string keys and
//     string values   c) a fixed two-property shape      -> b
//  2. dict.foo is:
//     a) "bar"   b) undefined   c) an error              -> a
//  3. dict.missingKey gives:
//     a) a compile error   b) undefined   c) null        -> b
//  4. dict.count = 3 would be:
//     a) fine   b) an error (value must be string)
//     c) a warning                                          -> b
//  5. Running the teacher code prints:
//     a) hello world   b) two lines   c) nothing         -> c
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * HTTP header maps for API tests: dynamic header bags typed
//    as [header: string]: string (Example 6).
//  * Selector/page maps in POM: friendly names -> CSS/XPath
//    locators loaded from a JSON config.
//  * Environment variables: process.env-style dictionaries
//    read with fallbacks.
//  * Query parameters: dynamic param maps for request
//    builders.
//  * Test-data tables: translation or locale files typed so
//    every value is a string but keys stay flexible.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * Index signature: [key: string]: string - any number of
//    properties, every key a string, every value a string.
//  * dict = { hello: "world", foo: "bar" } - two valid
//    entries.
//  * Reading a missing key -> undefined, NOT a compile error.
//  * Wrong value type (number) -> compile error.
//  * Fixed members + index signature can mix if value types
//    are compatible.
//  * Teacher code prints NOTHING - the object is only created.
//  * Real use: headers, selector maps, env vars, query
//    params, translation tables.
// =============================================================
