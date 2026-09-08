// =============================================================
//  TOPIC: INTERFACE FOR API TESTING - THE RESPONSE SHAPE (200)
//  Interfaces are heavily used in API testing: they describe
//  the SHAPE of the data an endpoint returns (or that a test
//  sends). Instead of guessing what a response contains, the
//  compiler checks it for you.
//  Here APIResponse describes an HTTP response: statuscode,
//  body, OPTIONAL headers and responseTime.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

// Interface are used in API Testing

interface APIResponse{
    statuscode:number;
    body: string;
    headers?: object;
    responseTime: number;
}

let responseData: APIResponse = {
    statuscode:200,
    body: "{}",
    responseTime: 200
}

console.log("Status:", responseData.statuscode);
console.log("Body:", responseData.body);

let responseData2: APIResponse = {
    statuscode:200,
    body: "{}",
    headers: {},
    responseTime: 200
}

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  interface APIResponse { statuscode, body, headers?,
//  responseTime }
//    - A CONTRACT for any HTTP response object the test suite
//      handles.
//    - statuscode: number   -> HTTP status code (200, 404...).
//    - body: string         -> the response payload as text
//      (often JSON).
//    - headers?: object     -> OPTIONAL (note the ?): some
//      responses carry header info, some tests do not need it.
//      The ? means an object WITHOUT headers is still valid.
//    - responseTime: number -> how long the call took (ms) -
//      used for PERFORMANCE assertions.
//
//  let responseData: APIResponse = { statuscode: 200,
//  body: "{}", responseTime: 200 }
//    - First response object. headers is OMITTED - allowed,
//      because headers is optional.
//    - body: "{}" means the JSON payload is an empty object.
//    - responseTime: 200 = the call took 200 ms.
//
//  console.log("Status:", responseData.statuscode);
//    -> Status: 200
//  console.log("Body:", responseData.body);
//    -> Body: {}
//
//  let responseData2: APIResponse = { statuscode: 200,
//  body: "{}", headers: {}, responseTime: 200 }
//    - Second response object - this one INCLUDES headers
//      (an empty object). Also valid.
//
//  WHY TWO OBJECTS? To show the SAME interface accepts
//  objects with AND without the optional headers property -
//  one contract, flexible where flexibility is safe.
//
//  Expected output:
//    Status: 200
//    Body: {}
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  When you call a restaurant and order food, the delivery
//  package ALWAYS has the same shape: the food box, the bill
//  slip, maybe a receipt (optional), and how long delivery
//  took. You know what to expect BEFORE you open it.
//  APIResponse is that "always the same shape" promise for API
//  responses: every response has a status code, a body and a
//  time - and MAY have headers. Tests written against the
//  interface never trip over a missing property, because the
//  compiler guarantees the shape.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: the same interface handles SUCCESS and ERROR
// responses (404 responses also carry statuscode + body)
const success: APIResponse = {
    statuscode: 200,
    body: '{"user":"John"}',
    responseTime: 150
};
const notFound: APIResponse = {
    statuscode: 404,
    body: '{"error":"user not found"}',
    responseTime: 12
};
console.log(success.statuscode);   // -> 200
console.log(notFound.statuscode);  // -> 404

// Example 2: a helper that validates ANY APIResponse - the
// interface makes the parameter type-checked
function logResponse(response: APIResponse): void {
    console.log(
        "[" + response.statuscode + "] " +
        response.body + " in " + response.responseTime + "ms"
    );
}
logResponse(success);    // -> [200] {"user":"John"} in 150ms
logResponse(notFound);   // -> [404] {"error":"user not found"} in 12ms

// Example 3: optional headers in use - some tests need them,
// others do not
const withHeaders: APIResponse = {
    statuscode: 200,
    body: "{}",
    headers: { "content-type": "application/json" },
    responseTime: 90
};
console.log(withHeaders.headers);   // -> { content-type: ... }
console.log(success.headers);       // -> undefined (not present)

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a typed ASSERTION helper - interface + unions
// make status checks self-documenting
function assertStatus(response: APIResponse, expected: number): void {
    const ok = response.statuscode === expected;
    console.log(
        (ok ? "PASS" : "FAIL") +
        " - expected " + expected + ", got " + response.statuscode
    );
}
assertStatus(success, 200);   // -> PASS - expected 200, got 200
assertStatus(notFound, 200);  // -> FAIL - expected 200, got 404

// Example 5: a function that BUILDS a response object from raw
// fetch data - useful for wrapping API clients
function toAPIResponse(
    statuscode: number,
    bodyText: string,
    timeMs: number
): APIResponse {
    return {
        statuscode: statuscode,
        body: bodyText,
        responseTime: timeMs
        // headers omitted -> optional, allowed
    };
}
const created = toAPIResponse(201, '{"id":99}', 45);
console.log(created.statuscode);   // -> 201

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: generic-ish real-world model - the interface
// describes the response while a wrapper class adds behaviour.
// This is how a small API automation client is born.
interface TypedResponse<T> {
    statuscode: number;
    body: T;               // generic: the caller decides the body type
    responseTime: number;
}
interface UserDTO {
    id: number;
    name: string;
    email: string;
}
function parseUserResponse(raw: string): UserDTO {
    return JSON.parse(raw) as UserDTO;
}
const rawBody = '{"id":1,"name":"Alice","email":"a@b.com"}';
const userResponse: TypedResponse<UserDTO> = {
    statuscode: 200,
    body: parseUserResponse(rawBody),
    responseTime: 88
};
console.log("User:", userResponse.body.name);
console.log("Status:", userResponse.statuscode);
// -> User: Alice
// -> Status: 200
// The generic TypedResponse<T> lets ONE interface describe
// responses for users, orders, products - any endpoint.
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: mistyping the status code as a string.
//     statuscode: "200"  // ERROR - interface says number.
//     HTTP status codes are NUMBERS (200), even though they
//     arrive as text in some raw logs.
//  MISTAKE 2: assuming headers is required.
//     The ? makes headers OPTIONAL. Objects without headers
//     are valid; reading .headers on them gives undefined -
//     guard with an if or use headers?.contentType.
//  MISTAKE 3: treating body as a parsed object.
//     body is typed string. JSON.parse(body) converts it to a
//     real object when you need to read fields.
//  MISTAKE 4: repeating the interface instead of extending it.
//     If some endpoints add a field (e.g. pagination), extend
//     APIResponse rather than copying its members everywhere.
//  MISTAKE 5: comparing responseTime without units.
//     responseTime: 200 is in MILLISECONDS by convention -
//     document the unit in the interface comment so a 2-second
//     timeout is written as 2000, not 2.
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Model response shapes as interfaces ONCE per endpoint
//    family (APIResponse) and reuse across helpers/assertions.
//  * Use ? for truly optional fields such as headers.
//  * Keep body as string until parsed, or use a GENERIC
//    interface (TypedResponse<T>) for typed bodies.
//  * Write assertion helpers that take the interface - every
//    call site is then compile-time checked.
//  * Document units (ms) and possible values (status codes) in
//    comments beside the interface members.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  In Java, the same idea is a POJO/DTO class or a record.
//
//  | Concept        | TypeScript              | Java (records)   |
//  |----------------|-------------------------|------------------|
//  | Response shape | interface APIResponse   | record ApiResponse(int statuscode, String body) |
//  | Optional field | headers?: object        | nullable field / Optional |
//  | Parsed body    | TypedResponse<UserDTO>  | Jackson ObjectMapper |
//  | Compile check  | YES (structural)        | YES (nominal)    |
//
//  Similarities: both define a typed blueprint for response
//  data; both give compile-time guarantees; both are used with
//  JSON libraries for parsing.
//  Differences: TS interfaces are erased and structural - a
//  plain object literal already satisfies them. Java needs a
//  real class/record and explicit deserialization (e.g.
//  Jackson). TS optional fields (?) have no direct Java
//  equivalent - Java uses null or Optional. Java records
//  generate equals/hashCode/toString automatically; TS
//  interfaces carry no runtime behaviour at all.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does the APIResponse interface describe?
//     A: The shape of an HTTP response used in tests:
//        statuscode (number), body (string), headers
//        (optional object) and responseTime (number).
//  Q2 (Beginner): Why is responseData without headers still
//     valid?
//     A: Because headers is OPTIONAL (headers?: object) - the
//        ? means the property may be omitted.
//  Q3 (Intermediate): What does this file print?
//     A: Status: 200 and Body: {} from the two console.logs of
//        responseData.
//  Q4 (Intermediate): How would you type a parsed JSON body?
//     A: Use a generic: interface TypedResponse<T> { body: T }
//        then TypedResponse<UserDTO> - parse with
//        JSON.parse(raw) as UserDTO.
//  Q5 (Senior SDET): How do interfaces make API test suites
//     maintainable?
//     A: One shared response interface documents every
//        endpoint's contract; assertion helpers take it as a
//        parameter, so a change to the API shape fails at
//        compile time across all tests. Teams catch contract
//        drift in CI instead of debugging flaky runtime
//        assertions.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Add a third APIResponse object with statuscode 500 and
//       log it.
//    2. Predict the two console.log outputs, then run and
//       confirm.
//    3. Write a helper isSuccess(r: APIResponse) returning
//       r.statuscode >= 200 && r.statuscode < 300.
//  2 MEDIUM:
//    4. Extend APIResponse with an optional errorMessage?
//       string, then build a 400 object that uses it.
//    5. Write assertResponseTime(r, maxMs) that PASS/FAIL logs
//       whether r.responseTime <= maxMs.
//  1 HARD:
//    6. Build TypedResponse<T> with a parseUserResponse and
//       parseOrderResponse (two DTO interfaces), then a
//       generic printResponse(r: TypedResponse<T>) helper that
//       logs status + JSON.stringify(body) - compile-checked
//       for both DTOs.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. headers is:
//     a) required   b) optional   c) forbidden          -> b
//  2. responseData.statuscode is:
//     a) "200"   b) 200   c) undefined                 -> b
//  3. This file prints:
//     a) Status: 200 / Body: {}   b) Status: 200 only
//     c) nothing                                        -> a
//  4. body: "{}" means:
//     a) a parsed object   b) a JSON string   c) null   -> b
//  5. APIResponse describes data used in:
//     a) UI testing only   b) API testing   c) no tests -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * API test clients (Supertest, fetch, Axios wrappers):
//    every response is typed with an interface, so assertions
//    autocomplete and typos fail at compile time.
//  * Contract testing: response interfaces double as living
//    documentation of what each endpoint returns.
//  * Performance suites: responseTime powers threshold
//    assertions (p95 < 500ms) with typed data.
//  * Error-path testing: one interface models 200 and 404
//    responses, so negative tests reuse the same helpers.
//  * Mock servers: the SAME interface types both real
//    responses and mocks - tests cannot tell them apart by
//    shape, only by value.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * APIResponse = contract for HTTP responses: statuscode
//    (number), body (string), headers? (optional), responseTime
//    (number).
//  * ? = optional - objects may omit the property.
//  * Two valid objects: one without headers, one with.
//  * File output: Status: 200 / Body: {}.
//  * body stays a STRING until JSON.parse.
//  * TypedResponse<T> makes one interface reusable for any
//    endpoint body.
//  * Real use: API clients, contract tests, performance
//    thresholds, mocks - compile-time checked responses.
// =============================================================
