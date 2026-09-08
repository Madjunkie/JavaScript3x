// =============================================================
//  TOPIC: Promise.race - the FIRST settled promise wins
//  Promise.race is like a horse race: the first horse to cross
//  the finish line (settle - succeed OR fail) wins, and the
//  others are ignored. Use it for timeouts and fastest-server
//  patterns.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

let fastServer = new Promise(function (resolve) {
    setTimeout(function () {
        resolve("Fast 100ms")
    }), 100
});

let slowServer = new Promise(function (resolve) {
    setTimeout(function () {
        resolve("Fast 500ms")
    }), 500
});

Promise.race([fastServer, slowServer]).then(function (winner) {
    console.log("Winner:", winner);
})

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  fastServer: a promise that resolves after ~100ms with
//    "Fast 100ms".
//  slowServer: a promise that resolves after ~500ms with
//    "Fast 500ms".
//
//  IMPORTANT - a quirk in the teacher's original code:
//  setTimeout(function () { resolve("Fast 100ms") }), 100
//  - The setTimeout call is `setTimeout(fn), 100`. The 100 is
//    OUTSIDE the setTimeout call, so the timer uses the DEFAULT
//    delay 0 (actually ~1ms in Node) instead of 100ms.
//    The same happens with 500.
//
//  So in practice:
//    fastServer resolves after ~1ms
//    slowServer resolves after ~1ms
//  Both are "immediately" settled timers. The teacher's
//  INTENT was 100ms vs 500ms - the corrected form is:
//
//    setTimeout(function () { resolve("Fast 100ms"); }, 100);
//
//  We keep the original code untouched; see the corrected
//  versions in the examples below.
//
//  Promise.race([fastServer, slowServer])
//  - Starts both promises. Resolves/rejects with the FIRST one
//    that SETTLES (whichever comes first - success OR failure).
//
//  .then(function (winner) { console.log("Winner:", winner); })
//  - Since both resolve and the fast one settles first, the
//    winner is fastServer's value.
//
//  Expected output (with the teacher's original code):
//    Winner: Fast 100ms
//  (with the intended 100ms vs 500ms delay, the output is the
//   same - the 100ms promise always wins the race.)
//
//  Note: the race includes a rejection if the FIRST settled
//  promise rejects - .catch() would receive it.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: fastest of two timers (correct setTimeout usage)
let quick = new Promise(function (resolve) {
    setTimeout(function () { resolve("Quick win"); }, 100);
});
let slow = new Promise(function (resolve) {
    setTimeout(function () { resolve("Slow loser"); }, 400);
});
Promise.race([quick, slow]).then(function (winner) {
    console.log("Ex1:", winner);
});
// -> Ex1: Quick win

// Example 2: race with an already-settled promise
let instant = Promise.resolve("Instant");
let delayed = new Promise(function (resolve) {
    setTimeout(function () { resolve("Delayed"); }, 300);
});
Promise.race([delayed, instant]).then(function (winner) {
    console.log("Ex2:", winner);
});
// -> Ex2: Instant

// Example 3: first REJECTION also wins the race
let failFast = Promise.reject("Error now");
let slowOk = new Promise(function (resolve) {
    setTimeout(function () { resolve("Slow success"); }, 300);
});
Promise.race([slowOk, failFast])
    .then(function (winner) {
        console.log("Ex3:", winner);
    })
    .catch(function (err) {
        console.log("Ex3 rejected:", err);
    });
// -> Ex3 rejected: Error now
// (race does NOT wait for the slow success - first settle wins,
//  even when it is a rejection)

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: TIMEOUT PATTERN - the most common race use case.
// If the API is slower than the timeout, the timeout wins.
function withTimeout(promise, ms) {
    let timeout = new Promise(function (resolve, reject) {
        setTimeout(function () {
            reject("Timeout after " + ms + "ms");
        }, ms);
    });
    return Promise.race([promise, timeout]);
}

let slowApi = new Promise(function (resolve) {
    setTimeout(function () { resolve("API response"); }, 500);
});
withTimeout(slowApi, 200)
    .then(function (data) {
        console.log("Ex4:", data);
    })
    .catch(function (err) {
        console.log("Ex4 error:", err);
    });
// -> Ex4 error: Timeout after 200ms

withTimeout(slowApi, 1000)
    .then(function (data) {
        console.log("Ex4b:", data);
    })
    .catch(function (err) {
        console.log("Ex4b error:", err);
    });
// -> Ex4b: API response
// (timeout 1000ms is longer than the API's 500ms - API wins)

// Example 5: fastest-server pattern - try 2 servers, use the
// quicker response
let serverA = new Promise(function (resolve) {
    setTimeout(function () { resolve("Server A: 200 OK"); }, 150);
});
let serverB = new Promise(function (resolve) {
    setTimeout(function () { resolve("Server B: 200 OK"); }, 80);
});
Promise.race([serverA, serverB]).then(function (winner) {
    console.log("Ex5:", winner);
});
// -> Ex5: Server B: 200 OK

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  A real "request with deadline" helper: race a slow API
//  against a timeout, and surface whichever settles first.
// =============================================================

function fetchWithDeadline(url, ms) {
    let request = new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Data from " + url);
        }, 300);
    });
    let deadline = new Promise(function (resolve, reject) {
        setTimeout(function () {
            reject("Deadline exceeded: " + url);
        }, ms);
    });
    return Promise.race([request, deadline]);
}

fetchWithDeadline("/users", 1000)
    .then(function (data) {
        console.log("Adv:", data);
    })
    .catch(function (err) {
        console.log("Adv error:", err);
    });
// -> Adv: Data from /users   (300ms < 1000ms deadline)

fetchWithDeadline("/slow-report", 150)
    .then(function (data) {
        console.log("Adv:", data);
    })
    .catch(function (err) {
        console.log("Adv error:", err);
    });
// -> Adv error: Deadline exceeded: /slow-report
// (deadline 150ms is shorter than the 300ms request)

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: thinking race waits for the SLOWEST or for all -
//     it settles with the FIRST settle, period.
//  MISTAKE 2: forgetting that a rejection can win the race -
//     always attach .catch().
//  MISTAKE 3: putting the delay outside setTimeout like the
//     teacher's original snippet (setTimeout(fn), 100) - the
//     delay is ignored. Write setTimeout(fn, 100).
//  MISTAKE 4: using race for "wait for all" - that is
//     Promise.all / allSettled.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * Use race for TIMEOUTS: race(apiPromise, timeoutPromise).
//  * Use race for fastest-server / fastest-source selection.
//  * Always handle .catch() - the first settle may be a
//    rejection.
//  * Keep timeout promises small and self-contained.
//  * For "wait for all and report", use allSettled; for
//    fail-fast, use all.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  race is similar to Java's CompletableFuture.anyOf() or a
//  Future.get(timeout) for deadlines.
//
//  | Concept            | JavaScript                     | Java                          |
//  |--------------------|--------------------------------|-------------------------------|
//  | First to settle    | Promise.race([...])           | CompletableFuture.anyOf(...)  |
//  | Timeout a call     | race(p, timeoutPromise)       | future.get(2, TimeUnit.SECONDS) |
//  | Fastest server     | race([a, b]).then(...)        | anyOf + manual timing         |
//  | Timeout exception  | rejection reason              | TimeoutException              |
//
//  Similarities: both return the first completed result; both
//  support deadlines.
//  Differences: Java's get(timeout) THROWS TimeoutException
//  synchronously; JS race rejects the returned promise. anyOf()
//  returns the raw value; race gives you the value of the
//  first settled promise in the chain.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What does Promise.race do?
//     A: It settles with the FIRST promise to settle (resolve
//        or reject); the rest are ignored.
//  Q2 (Beginner): Can a rejection win the race?
//     A: Yes - the first settlement wins regardless of outcome.
//  Q3 (Intermediate): How do you implement a timeout?
//     A: race(apiPromise, timeoutPromise) where the timeout
//        rejects after N ms.
//  Q4 (Intermediate): race vs all - what is the difference?
//     A: race = first settle wins; all = wait for every
//        promise, fail on first rejection.
//  Q5 (Senior SDET): Where do you use race in automation?
//     A: Network timeouts, waiting for any of several elements
//       or responses, fail-fast deadlines on flaky calls.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Race two timers (200ms vs 100ms); log the winner.
//    2. Race a resolved promise against a slow one.
//    3. Race with one rejecting promise; catch the error.
//  2 MEDIUM:
//    4. Build withTimeout(p, ms) and test both faster/slower
//       cases.
//    5. Race 3 servers with different delays; log the fastest.
//  1 HARD:
//    6. Build a retry-with-timeout: try an API call, on
//       timeout retry once, then fail - combining race,
//       catch, and recursion.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. Promise.race settles with: a) the slowest  b) the first
//     to settle  c) all of them                              -> b
//  2. If the first to settle rejects, race: a) waits for a
//     success  b) rejects  c) resolves undefined             -> b
//  3. The main use of race is: a) parallel data  b) timeouts
//     c) reports                                             -> b
//  4. setTimeout(fn), 100 (delay outside) runs the timer after:
//     a) 100ms  b) ~0ms  c) never                            -> b
//  5. To wait for ALL promises use: a) race  b) all  c) none  -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * Network timeouts: every request library uses a race-style
//    deadline internally (axios timeout, Playwright timeout).
//  * Playwright: race([page.waitForSelector('#a'), page.waitForSelector('#b')])
//    to proceed when EITHER element appears.
//  * API tests: enforce response deadlines so a hung server
//    fails the test quickly instead of hanging the suite.
//  * Fastest mirror/CDN: request the same asset from 2 hosts,
//    use the first response.
//  * Flaky handling: race a retry promise against a timeout to
//    bound total wait time.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * race([...]) settles with the FIRST settled promise.
//  * First can be a success OR a failure - add .catch().
//  * Main pattern: race(apiPromise, timeoutPromise).
//  * setTimeout(fn, delay) - delay INSIDE the call.
//  * Use all / allSettled when you need every result.
//  * Java equivalent: anyOf(), future.get(timeout).
//  * Real use: timeouts, fastest server, either-element waits.
// =============================================================
