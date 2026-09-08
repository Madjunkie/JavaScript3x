// =============================================================
//  TOPIC: GENERIC API RESPONSE WRAPPER (212)
//  The classic API-automation use of generics: ONE generic
//  function wraps ANY response data together with its status
//  code. The caller decides what data type to wrap - string,
//  boolean, or a whole object - and gets that type back,
//  fully preserved.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

function wrapResponse<T>(statusCode: number, data: T): { statusCode: number; data: T } {
    return { statusCode: statusCode, data: data };
}

let userResp = wrapResponse<string>(200, "admin");
console.log(userResp);


let flagResp = wrapResponse<boolean>(200, true);
console.log(flagResp);

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  function wrapResponse<T>(statusCode: number, data: T):
//  { statusCode: number; data: T } {
//    - A GENERIC function with two parameters:
//        statusCode: number (always a number)
//        data: T (the payload - type decided by the caller)
//    - The RETURN TYPE is an OBJECT SHAPE (an inline type):
//        { statusCode: number; data: T }
//      meaning: an object with a number statusCode and a data
//      field of the SAME type T that was passed in.
//    - The function body builds exactly that object and
//      returns it.
//
//  let userResp = wrapResponse<string>(200, "admin");
//    - Call with T = string: wraps the string "admin" with
//      status 200.
//    - userResp is typed { statusCode: number; data: string }.
//    - userResp.data is a STRING - the compiler knows it.
//
//  console.log(userResp);
//    -> { statusCode: 200, data: 'admin' }
//
//  let flagResp = wrapResponse<boolean>(200, true);
//    - Call with T = boolean: wraps true with status 200.
//    - flagResp.data is a BOOLEAN.
//
//  console.log(flagResp);
//    -> { statusCode: 200, data: true }
//
//  Expected output:
//    { statusCode: 200, data: 'admin' }
//    { statusCode: 200, data: true }
//
//  WHY GENERIC? Without <T> you would need
//  wrapStringResponse(), wrapBooleanResponse(),
//  wrapUserResponse()... - one per type. With <T>, ONE
//  function wraps any payload AND remembers its type in the
//  return value.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A DELIVERY BOX with a label: the box always carries a
//  status label ("200 OK") and one ITEM inside. The box does
//  not care what the item is - a letter, a book, a toy. But
//  the label tells you exactly what kind of item is inside.
//  wrapResponse is the box: statusCode is the label, data is
//  the item. Pass a string, get a box labelled "string";
//  pass a boolean, get a box labelled "boolean".
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: wrapping a NUMBER (e.g. an id)
let idResp = wrapResponse<number>(201, 42);
console.log(idResp);
// -> { statusCode: 201, data: 42 }
console.log("Id type-safe:", idResp.data + 1);
// -> Id type-safe: 43   (data is a real number)

// Example 2: wrapping an OBJECT - the most common real case:
// API JSON bodies
interface UserDTO {
    id: number;
    name: string;
}
let userObjectResp = wrapResponse<UserDTO>(200, {
    id: 1,
    name: "Alice"
});
console.log(userObjectResp.data.name);
// -> Alice
// userObjectResp.data is a UserDTO - the compiler knows .name
// exists.

// Example 3: type INFERENCE - you can skip <T> and TypeScript
// infers it from the data argument
let inferredResp = wrapResponse(404, "Not Found");
console.log(inferredResp);
// -> { statusCode: 404, data: 'Not Found' }
// inferredResp.data is automatically typed as string.

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: using the wrapper to UNIFY responses from a fake
// API client - every "call" returns the same shape
interface ApiEnvelope<T> {
    statusCode: number;
    data: T;
}
function fakeGetUser(): ApiEnvelope<UserDTO> {
    return wrapResponse<UserDTO>(200, { id: 7, name: "Bob" });
}
function fakeGetFlag(): ApiEnvelope<boolean> {
    return wrapResponse<boolean>(200, true);
}
const userEnvelope = fakeGetUser();
const flagEnvelope = fakeGetFlag();
console.log(userEnvelope.statusCode + " -> " + userEnvelope.data.name);
// -> 200 -> Bob
console.log(flagEnvelope.statusCode + " -> " + flagEnvelope.data);
// -> 200 -> true
// Both envelopes share ONE shape - test helpers can treat
// every response uniformly while keeping each data type.

// Example 5: an assertion helper that works on ANY envelope -
// generic functions compose with generic wrappers
function expectStatus<T>(envelope: { statusCode: number; data: T }, expected: number): void {
    const ok = envelope.statusCode === expected;
    console.log((ok ? "PASS" : "FAIL") + " - expected status " + expected);
}
expectStatus<UserDTO>(userEnvelope, 200);
// -> PASS - expected status 200
expectStatus<boolean>(flagEnvelope, 404);
// -> FAIL - expected status 404

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a real-style API test with the generic envelope -
// a client returns typed envelopes, and tests unwrap them
// safely. The generic type flows: client -> envelope -> test.
interface OrderDTO {
    orderId: number;
    total: number;
}
function fakeCreateOrder(order: OrderDTO): ApiEnvelope<OrderDTO> {
    // simulate a POST /orders returning the created order
    return wrapResponse<OrderDTO>(201, order);
}
function fakeDeleteOrder(orderId: number): ApiEnvelope<boolean> {
    // simulate DELETE /orders/:id returning success
    return wrapResponse<boolean>(200, true);
}
const newOrder = fakeCreateOrder({ orderId: 1001, total: 249.99 });
console.log("Created order " + newOrder.data.orderId + " (status " + newOrder.statusCode + ")");
// -> Created order 1001 (status 201)
const deleteOk = fakeDeleteOrder(1001);
console.log("Delete succeeded: " + deleteOk.data);
// -> Delete succeeded: true
expectStatus<OrderDTO>(newOrder, 201);
// -> PASS - expected status 201
// One generic wrapper + one generic assertion = a whole typed
// API test harness in a few lines.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting <T> and letting data default.
//     wrapResponse(200, "admin") infers fine, but if the data
//     is ambiguous you may get a wide type - write <T>
//     explicitly when clarity matters.
//  MISTAKE 2: assuming the returned data keeps its runtime
//     type only - it keeps its COMPILE type too.
//     userResp.data is string, so userResp.data.toUpperCase()
//     compiles; number methods on it would not.
//  MISTAKE 3: unpacking the envelope and losing the type.
//     const { data } = wrapResponse<UserDTO>(200, user);
//     data stays UserDTO - destructuring does not erase it.
//  MISTAKE 4: comparing a data field without checking the
//     status first.
//     A 404 envelope may carry an error payload, not the
//     expected UserDTO. Assert status before trusting data.
//  MISTAKE 5: treating statusCode as a string.
//     statusCode: 200 is a NUMBER - "200" comparisons fail.
//     Keep the wrapper's status numeric.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Define ONE envelope shape (statusCode + data) and wrap
//    every API response with it - uniform, typed responses.
//  * Let the generic carry the payload type (T) so tests get
//    autocomplete and compile checks on response fields.
//  * Name the envelope interface (ApiEnvelope<T>) and reuse it
//    instead of repeating the inline object type.
//  * Assert the status code BEFORE using data - envelopes can
//    carry errors too.
//  * Combine with generic assertions (expectStatus<T>) for a
//    compact, fully typed API test toolkit.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//
//  | Concept           | TypeScript             | Java            |
//  |-------------------|------------------------|-----------------|
//  | Generic wrapper   | function wrapResponse<T>(code, data) | <T> ApiResponse<T> wrap(int code, T data) |
//  | Envelope class    | interface ApiEnvelope<T> | class ApiResponse<T> |
//  | Typed body        | data: T                | T data          |
//  | Real framework    | hand-written or axios  | RestAssured/Jackson generics |
//
//  Similarities: generic envelopes exist in both; both
//  preserve the payload type at compile time; both model
//  status + body + typed data.
//  Differences: Java generics work on CLASSES only - ApiResponse<T> needs a real class; TS interfaces are erased. Java cannot parameterise with primitives (Integer); TS uses number/boolean directly. Java's RestAssured returns its own Response type and uses Jackson TypeReference<T> for deserialisation; TS typically casts or uses the generic wrapper directly.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does wrapResponse<string>(200, "admin")
//     return?
//     A: An object { statusCode: 200, data: "admin" } - and
//        its compile type is { statusCode: number; data:
//        string }.
//  Q2 (Beginner): What does this file print?
//     A: { statusCode: 200, data: 'admin' } then
//        { statusCode: 200, data: true }.
//  Q3 (Intermediate): Why is the return type written as an
//     object shape?
//     A: It declares the envelope inline: statusCode is always
//        number, while data keeps the caller's T. The same
//        shape is better extracted as interface ApiEnvelope<T>.
//  Q4 (Intermediate): What is the benefit of data: T over
//     data: any?
//     A: The compiler remembers the payload type - userResp.
//        data is string, so type errors surface at compile
//        time instead of runtime.
//  Q5 (Senior SDET): How do generic envelopes shape API test
//     frameworks?
//     A: Every client method returns the same ApiEnvelope<T>;
//     assertions and reporters handle responses uniformly
//     while each payload stays typed. Adding an endpoint means
//     a DTO interface + one generic call - no new wrapper
//     code, no unsafe casts, full compile-time safety.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's two output lines, then run it.
//    2. Wrap a number (e.g. wrapResponse<number>(200, 42)) and
//       log it.
//    3. Call wrapResponse without <T> and confirm inference
//       works.
//  2 MEDIUM:
//    4. Extract interface ApiEnvelope<T> (Example 4) and
//       rewrite the teacher calls to use it.
//    5. Write fakeGetUser/fakeGetFlag (Example 4) and an
//       expectStatus<T> helper, then test both.
//  1 HARD:
//    6. Build the full typed API harness (Example 6): DTO
//       interfaces (User, Order), fake CRUD functions using
//       wrapResponse, an expectStatus<T> assertion, and a
//       test flow covering create/read/delete with status
//       checks.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. wrapResponse<string>(200, "admin") returns an object
//     whose data is:
//     a) any   b) string   c) unknown                -> b
//  2. flagResp.data is typed:
//     a) boolean   b) string   c) object             -> a
//  3. The file prints:
//     a) two objects   b) 200 twice   c) nothing     -> a
//  4. The data type in the return shape is:
//     a) fixed as string   b) the caller's T   c) any -> b
//  5. Without <T>, TypeScript can still:
//     a) infer T from the data argument   b) never compile
//     c) default to number                            -> a
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * API clients: every endpoint returns ApiEnvelope<T> -
//    tests unwrap typed bodies safely.
//  * Contract tests: DTO interfaces + generic wrapper document
//    each endpoint's payload.
//  * Mock servers: mocks return the same envelope as the real
//    API - tests cannot tell the difference.
//  * Assertion helpers: expectStatus<T> works on every
//    response regardless of payload type.
//  * Reporting: envelope shape unifies success/error handling
//    in logs and CI integrations.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * wrapResponse<T>(statusCode, data) -> { statusCode:
//    number; data: T }.
//  * T is decided per call and preserved in the return type.
//  * userResp -> { statusCode: 200, data: 'admin' } (data:
//    string).
//  * flagResp -> { statusCode: 200, data: true } (data:
//    boolean).
//  * Extract interface ApiEnvelope<T> for reuse.
//  * Generic assertions compose with generic wrappers.
//  * Assert status before trusting data.
//  * File output: two envelope objects.
// =============================================================
