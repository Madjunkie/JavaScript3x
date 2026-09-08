// =============================================================
//  TOPIC: ENUM FOR HTTP METHODS IN API TESTS (209)
//  HTTP methods (GET, POST, PUT, DELETE) are a perfect enum:
//  a fixed set the whole API test suite shares. Instead of
//  writing "GET" / "post" / "DELETE" inconsistently across
//  tests, one HTTPMethod enum keeps every call uniform and
//  typo-free.
//  (The teacher's member names Geto/posto/puto/deleto are
//  playful/typo'd names - preserved. The VALUES are the real
//  uppercase HTTP verbs.)
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved - do not change)
// =============================================================

enum HTTPMethod {
    Geto = "GET",
    posto = "POST",
    puto = "PUT",
    deleto = "DELETE"
}

function sendRequest(method: HTTPMethod, endpoint: string): void {
    console.log(method + " " + endpoint + " → 200 OK");
}

sendRequest(HTTPMethod.Geto, "/api/users");
sendRequest(HTTPMethod.posto, "/api/users");
sendRequest(HTTPMethod.deleto, "/api/users/1");

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  enum HTTPMethod {
//      Geto = "GET",
//      posto = "POST",
//      puto = "PUT",
//      deleto = "DELETE"
//  }
//    - Four members representing the four HTTP verbs.
//    - The NAMES are unusual (Geto, posto, puto, deleto - the
//      teacher's invented spellings). The VALUES are what
//      really matters: "GET", "POST", "PUT", "DELETE" - the
//      exact strings the HTTP protocol uses.
//
//  function sendRequest(method: HTTPMethod, endpoint: string)
//  : void { console.log(method + " " + endpoint + " → 200
//  OK"); }
//    - Takes the method as an HTTPMethod (only the four
//      members are legal) and the endpoint path as a string.
//    - Logs "<METHOD> <endpoint> → 200 OK" - simulating a
//      successful API response.
//
//  sendRequest(HTTPMethod.Geto, "/api/users");
//    -> GET /api/users → 200 OK
//  sendRequest(HTTPMethod.posto, "/api/users");
//    -> POST /api/users → 200 OK
//  sendRequest(HTTPMethod.deleto, "/api/users/1");
//    -> DELETE /api/users/1 → 200 OK
//
//  Expected output:
//    GET /api/users → 200 OK
//    POST /api/users → 200 OK
//    DELETE /api/users/1 → 200 OK
//
//  WHY A MIXED-CASE NAME IS STILL FINE: the NAME (Geto) is
//  only used inside TypeScript code; the VALUE ("GET") is what
//  leaves the program in the HTTP request. Since the enum
//  member carries the correct value, even an oddly named
//  member produces a correct request.
// =============================================================

// =============================================================
//  SECTION 2 - 5TH-GRADE EXPLANATION + ANALOGY
//  A REMOTE CONTROL for a TV: the buttons are labelled POWER,
//  VOLUME, CHANNEL. Inside the remote, each button sends a
//  specific signal - the LABEL on the button does not matter
//  to the TV, only the SIGNAL does.
//  HTTPMethod is the remote: the member names (Geto, posto)
//  are the button labels; the values ("GET", "POST") are the
//  signals sent over HTTP. As long as the signal is right,
//  the server responds correctly.
// =============================================================

// =============================================================
//  SECTION 3 - BEGINNER EXAMPLES (3)
// =============================================================

// Example 1: calling sendRequest with every member
sendRequest(HTTPMethod.puto, "/api/users/1");
// -> PUT /api/users/1 → 200 OK
sendRequest(HTTPMethod.Geto, "/api/health");
// -> GET /api/health → 200 OK
// Every call uses the enum - no raw strings anywhere.

// Example 2: a function that builds the enum from a plain
// string (e.g. from a data file or user input)
function toHTTPMethod(raw: string): HTTPMethod {
    switch (raw.toUpperCase()) {
        case "GET":
            return HTTPMethod.Geto;
        case "POST":
            return HTTPMethod.posto;
        case "PUT":
            return HTTPMethod.puto;
        case "DELETE":
            return HTTPMethod.deleto;
        default:
            throw new Error("Unsupported HTTP method: " + raw);
    }
}
sendRequest(toHTTPMethod("get"), "/api/users");
// -> GET /api/users → 200 OK
sendRequest(toHTTPMethod("DELETE"), "/api/users/2");
// -> DELETE /api/users/2 → 200 OK
// toUpperCase() means "get", "Get" and "GET" all work.

// Example 3: iterating the enum for documentation or a
// method list
const methods: string[] = Object.values(HTTPMethod);
console.log(methods);
// -> [ 'GET', 'POST', 'PUT', 'DELETE' ]

// =============================================================
//  SECTION 4 - INTERMEDIATE EXAMPLES (2)
// =============================================================

// Example 4: a typed API REQUEST builder - the enum guarantees
// the method, and helpers keep calls readable
interface ApiRequest {
    method: HTTPMethod;
    endpoint: string;
    body?: string;
}
function buildGet(endpoint: string): ApiRequest {
    return { method: HTTPMethod.Geto, endpoint: endpoint };
}
function buildPost(endpoint: string, body: string): ApiRequest {
    return { method: HTTPMethod.posto, endpoint: endpoint, body: body };
}
function execute(request: ApiRequest): void {
    const bodyInfo = request.body === undefined ? "" : " body=" + request.body;
    console.log(
        "SENDING " + request.method + " " + request.endpoint + bodyInfo
    );
}
execute(buildGet("/api/users"));
// -> SENDING GET /api/users
execute(buildPost("/api/users", '{"name":"Alice"}'));
// -> SENDING POST /api/users body={"name":"Alice"}
// A typo like buildGet("/api/users").method = "gett" cannot
// compile - method is typed HTTPMethod.

// Example 5: REST semantics as readable rules - the enum
// powers switch-based logic per verb
function describeCall(method: HTTPMethod): string {
    switch (method) {
        case HTTPMethod.Geto:
            return "READ: fetch data";
        case HTTPMethod.posto:
            return "CREATE: add new data";
        case HTTPMethod.puto:
            return "UPDATE: replace data";
        case HTTPMethod.deleto:
            return "DELETE: remove data";
    }
}
console.log(describeCall(HTTPMethod.Geto));    // -> READ: fetch data
console.log(describeCall(HTTPMethod.deleto));  // -> DELETE: remove data

// =============================================================
//  SECTION 5 - ADVANCED EXAMPLE (1)
// =============================================================

// Example 6: a REAL REST CRUD cycle - one enum drives a full
// user lifecycle test, the kind of flow API automation suites
// run daily
function apiCall(method: HTTPMethod, endpoint: string, body?: string): void {
    const payload = body === undefined ? "" : " | body: " + body;
    console.log("→ " + method + " " + endpoint + payload + " ... 200 OK");
}
function fullUserLifecycle(): void {
    console.log("=== USER CRUD CYCLE ===");
    apiCall(HTTPMethod.posto, "/api/users", '{"name":"Bob"}');
    // -> CREATE
    apiCall(HTTPMethod.Geto, "/api/users/1");
    // -> READ
    apiCall(HTTPMethod.puto, "/api/users/1", '{"name":"Bobby"}');
    // -> UPDATE
    apiCall(HTTPMethod.Geto, "/api/users/1");
    // -> READ again (verify the update)
    apiCall(HTTPMethod.deleto, "/api/users/1");
    // -> DELETE
    console.log("=== CYCLE COMPLETE ===");
}
fullUserLifecycle();
// -> === USER CRUD CYCLE ===
// -> → POST /api/users | body: {"name":"Bob"} ... 200 OK
// -> → GET /api/users/1 ... 200 OK
// -> → PUT /api/users/1 | body: {"name":"Bobby"} ... 200 OK
// -> → GET /api/users/1 ... 200 OK
// -> → DELETE /api/users/1 ... 200 OK
// -> === CYCLE COMPLETE ===
// =============================================================

// =============================================================
//  SECTION 6 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: using raw strings in API calls.
//     sendRequest("GET", ...) fails to compile because the
//     parameter is HTTPMethod. Strings are also inconsistent
//     ("get" vs "GET") - the enum removes the question.
//  MISTAKE 2: thinking the member NAME is sent over HTTP.
//     HTTPMethod.Geto sends "GET" (the VALUE). The odd name
//     never leaves the code - the value does.
//  MISTAKE 3: mismatching the value case.
//     If a member were Geto = "get" (lowercase), servers would
//     reject it. HTTP verbs are UPPERCASE by protocol.
//  MISTAKE 4: forgetting PATCH/HEAD/OPTIONS exist.
//     Real suites often need PATCH too - add members as
//     needed. The enum grows in ONE place.
//  MISTAKE 5: expecting the console.log to show the member
//     name.
//     method + " " + endpoint prints "GET /api/users" - the
//     value, not "Geto".
// =============================================================

// =============================================================
//  SECTION 7 - BEST PRACTICES
//  * Model HTTP verbs as an enum with UPPERCASE values -
//    protocol-correct and typo-free.
//  * Use proper member names (Get, Post, Put, Delete, Patch)
//    - the teacher's Geto/posto work but readable names are
//    the professional convention.
//  * Accept HTTPMethod in every request-builder and API
//    client method - never a raw string.
//  * Parse external strings through toHTTPMethod() with
//    toUpperCase() for case-insensitive input.
//  * Extend the enum (Patch, Head) rather than adding ad-hoc
//    strings when the suite grows.
// =============================================================

// =============================================================
//  SECTION 8 - JAVA <-> JAVASCRIPT COMPARISON
//  Java REST clients (RestAssured, Spring) do the same.
//
//  | Concept          | TypeScript            | Java             |
//  |------------------|-----------------------|------------------|
//  | HTTP verbs       | enum HTTPMethod { Geto = "GET" } | enum HttpMethod { GET } or RequestMethod |
//  | Request param    | method: HTTPMethod     | HttpMethod method |
//  | Send request     | sendRequest(method,..)  | RestAssured.given().method(method) |
//
//  Similarities: enums type the verb in both languages;
//  RestAssured's HttpMethod and TS enums both restrict the
//  allowed set; both switch cleanly.
//  Differences: Java's built-in enums (HttpMethod.GET) are
//  UPPERCASE constants without string values; TS string enums
//  carry the wire value directly ("GET"). RestAssured accepts
//  its own enum type; a TS client typically defines its own
//  HTTPMethod enum and passes .valueOf-style strings to fetch/
//  axios.
// =============================================================

// =============================================================
//  SECTION 9 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does HTTPMethod.posto evaluate to?
//     A: "POST" - the uppercase HTTP verb stored as the
//        member's value.
//  Q2 (Beginner): What does sendRequest(HTTPMethod.Geto,
//     "/api/users") print?
//     A: GET /api/users → 200 OK.
//  Q3 (Intermediate): Why do the member names not matter to
//     the server?
//     A: The server only sees the VALUE ("GET", "POST").
//        Names are local code; values travel over HTTP.
//  Q4 (Intermediate): What happens if you pass a raw "PATCH"
//     string?
//     A: A compile error - sendRequest expects HTTPMethod. Add
//        a Patch member (or parse via toHTTPMethod) first.
//  Q5 (Senior SDET): How should a REST test framework model
//     methods?
//     A: One shared HTTPMethod enum with protocol-correct
//     UPPERCASE values, accepted by every request builder and
//     client. Suites compose CRUD cycles from it; adding PATCH
//     is a one-line enum change. Typed methods eliminate the
//     classic "get vs GET" inconsistency across a team.
// =============================================================

// =============================================================
//  SECTION 10 - PRACTICE EXERCISES
//  3 EASY:
//    1. Predict the file's three output lines, then run it.
//    2. Call sendRequest with HTTPMethod.puto and an endpoint
//       of your choice.
//    3. Add members Patch = "PATCH" and Head = "HEAD" to the
//       enum and send both.
//  2 MEDIUM:
//    4. Extend toHTTPMethod() to handle "patch" and "head".
//    5. Build the ApiRequest builder (Example 4) with
//       buildPut() and buildDelete() helpers.
//  1 HARD:
//    6. Build the full CRUD-cycle framework (Example 6): enum,
//       toHTTPMethod(), ApiRequest + builders, apiCall()
//       executor, and a data-driven test that runs the whole
//       user lifecycle for three different users.
// =============================================================

// =============================================================
//  SECTION 11 - MINI QUIZ (answers at the end)
//  1. The VALUE of HTTPMethod.deleto is:
//     a) "deleto"   b) "DELETE"   c) 3                  -> b
//  2. The odd member names (Geto, posto) are:
//     a) sent to the server   b) only local code names -
//     values go over HTTP   c) illegal in TypeScript       -> b
//  3. sendRequest("GET", "/api/users") is:
//     a) fine   b) a compile error   c) a warning      -> b
//  4. This enum models:
//     a) browsers   b) HTTP verbs   c) severities      -> b
//  5. The file makes:
//     a) one call   b) three calls   c) no calls       -> b
// =============================================================

// =============================================================
//  SECTION 12 - REAL-TIME AUTOMATION USAGE (SDET)
//  * API test suites: every request goes through the enum, so
//    method typos are impossible.
//  * RestAssured-style clients: HTTPMethod maps to fetch/
//    axios/Playwright request options.
//  * CRUD lifecycle tests: create-read-update-delete cycles
//    built from the enum (Example 6).
//  * Data-driven tests: method + endpoint + body rows from
//    JSON are parsed via toHTTPMethod() and executed.
//  * Contract/documentation: Object.values(HTTPMethod) lists
//    the supported verbs for docs and method-permission
//    checks.
// =============================================================

// =============================================================
//  SECTION 13 - REVISION NOTES (one page)
//  * HTTPMethod enum: Geto/posto/puto/deleto -> "GET"/"POST"/
//    "PUT"/"DELETE".
//  * Names are local; VALUES are the real HTTP verbs.
//  * sendRequest(method: HTTPMethod, endpoint: string) prints
//    "<METHOD> <endpoint> → 200 OK".
//  * File output: GET /api/users → 200 OK / POST /api/users →
//    200 OK / DELETE /api/users/1 → 200 OK.
//  * Raw strings are rejected at compile time - parse with
//    toHTTPMethod(raw.toUpperCase()).
//  * Professional convention: readable names (Get, Post) and
//    protocol values UPPERCASE.
// =============================================================
