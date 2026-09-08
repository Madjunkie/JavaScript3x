// =============================================================
//  TOPIC: CALLBACK HELL - the real e-commerce order flow
//  This file shows what callback hell looks like in a REAL
//  backend API scenario: login -> profile -> orders ->
//  order details -> payment -> shipping -> product ->
//  confirmation email -> notification -> report.
//  TEN async steps, each nested inside the previous one.
//  The functions (loginUser, getUserProfile, ...) are NOT
//  defined here - they are the "API" your app would import.
//  The chain below shows HOW you would call them.
// =============================================================

// =============================================================
//  YOUR ORIGINAL CODE (preserved)
// =============================================================

loginUser("pramod@example.com", "password123", function (loginError, user) {

    if (loginError) {
        console.log("Login failed:", loginError);
        return;
    }

    console.log("User logged in:", user.id);

    getUserProfile(user.id, function (profileError, profile) {

        if (profileError) {
            console.log("Failed to get profile:", profileError);
            return;
        }

        console.log("Profile received");

        getUserOrders(user.id, function (ordersError, orders) {

            if (ordersError) {
                console.log("Failed to get orders:", ordersError);
                return;
            }

            console.log("Orders received");

            getOrderDetails(orders[0].id, function (orderError, order) {

                if (orderError) {
                    console.log("Failed to get order:", orderError);
                    return;
                }

                console.log("Order details received");

                getPaymentDetails(order.paymentId, function (paymentError, payment) {

                    if (paymentError) {
                        console.log("Failed to get payment:", paymentError);
                        return;
                    }

                    console.log("Payment details received");

                    getShippingDetails(order.shippingId, function (shippingError, shipping) {

                        if (shippingError) {
                            console.log("Failed to get shipping:", shippingError);
                            return;
                        }

                        console.log("Shipping details received");

                        getProductDetails(order.productId, function (productError, product) {

                            if (productError) {
                                console.log("Failed to get product:", productError);
                                return;
                            }

                            console.log("Product details received");

                            sendConfirmationEmail(
                                user.email,
                                order,
                                payment,
                                shipping,
                                product,
                                function (emailError, emailResult) {

                                    if (emailError) {
                                        console.log(
                                            "Failed to send email:",
                                            emailError
                                        );
                                        return;
                                    }

                                    console.log("Confirmation email sent");

                                    updateNotificationStatus(
                                        user.id,
                                        function (notificationError, result) {

                                            if (notificationError) {
                                                console.log(
                                                    "Failed to update notification:",
                                                    notificationError
                                                );
                                                return;
                                            }

                                            console.log(
                                                "Notification status updated"
                                            );

                                            generateReport(
                                                user,
                                                profile,
                                                order,
                                                payment,
                                                shipping,
                                                product,
                                                function (reportError, report) {

                                                    if (reportError) {
                                                        console.log(
                                                            "Failed to generate report:",
                                                            reportError
                                                        );
                                                        return;
                                                    }

                                                    console.log(
                                                        "Everything completed!"
                                                    );

                                                    console.log(report);
                                                }
                                            );
                                        }
                                    );
                                }
                            );
                        });
                    });
                });
            });
        });
    });
});

// =============================================================
//  SECTION 1 - HOW THE ORIGINAL CODE WORKS (line by line)
//
//  THE ERROR-FIRST CONVENTION (Node.js style):
//  Every function follows callback(error, result):
//    - error  -> null when everything worked
//    - result -> the data you need (user, profile, ...)
//  The very first thing each callback does is CHECK the error.
//  If there is one, log it and `return` - STOP the chain.
//  If error is null, use the result and call the next step.
//
//  THE CHAIN (each step needs data from the previous one):
//    loginUser(email, password, cb)
//      -> user
//      -> getUserProfile(user.id, cb)
//      -> profile
//      -> getUserOrders(user.id, cb)
//      -> orders
//      -> getOrderDetails(orders[0].id, cb)
//      -> order
//      -> getPaymentDetails(order.paymentId, cb)
//      -> payment
//      -> getShippingDetails(order.shippingId, cb)
//      -> shipping
//      -> getProductDetails(order.productId, cb)
//      -> product
//      -> sendConfirmationEmail(user.email, order, payment,
//                               shipping, product, cb)
//      -> emailResult
//      -> updateNotificationStatus(user.id, cb)
//      -> result
//      -> generateReport(user, profile, order, payment,
//                        shipping, product, cb)
//      -> report
//      -> "Everything completed!" + console.log(report)
//
//  WHY IS IT SO DEEP?
//  Because every step is async and every step depends on the
//  result of the previous one. The ONLY callback way to say
//  "wait for this, then do that" is nesting. 10 steps = 10
//  levels of indentation. This is callback hell at maximum.
//
//  IMPORTANT: running this file AS-IS throws ReferenceError:
//  loginUser is not defined - the API functions are not in
//  this file. That is expected; the file teaches the CALLING
//  pattern. Section 4 provides a runnable version.
// =============================================================

// =============================================================
//  SECTION 2 - BEGINNER EXAMPLES
// =============================================================

// Example 1: error-first callback, minimal version
function findUser(id, callback) {
    if (id <= 0) {
        callback("invalid id", null);          // error path
    } else {
        callback(null, { id: id, name: "Pramod" });  // success path
    }
}
findUser(5, function (err, user) {
    if (err) {
        console.log("Error: " + err);
        return;
    }
    console.log("Found: " + user.name);
});
findUser(-1, function (err, user) {
    if (err) {
        console.log("Error: " + err);
        return;
    }
    console.log("Found: " + user.name);
});
// -> Found: Pramod
// -> Error: invalid id

// Example 2: two async steps with error-first callbacks
function fetchToken(callback) {
    setTimeout(function () {
        callback(null, "tok_abc");
    }, 200);
}
function fetchProfile(token, callback) {
    setTimeout(function () {
        if (token !== "tok_abc") {
            callback("bad token", null);
        } else {
            callback(null, { role: "admin" });
        }
    }, 200);
}
fetchToken(function (err, token) {
    if (err) { console.log("Token error: " + err); return; }
    fetchProfile(token, function (err, profile) {
        if (err) { console.log("Profile error: " + err); return; }
        console.log("Profile role: " + profile.role);
    });
});
// -> Profile role: admin

// =============================================================
//  SECTION 3 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 3: one helper that fetches ANY resource - shows why
// the chain above repeats the same pattern 10 times
function apiGet(resource, id, callback) {
    setTimeout(function () {
        let data = { id: id, resource: resource, ok: true };
        callback(null, data);   // pretend the API always works
    }, 200);
}
apiGet("user", 42, function (err, user) {
    if (err) { console.log("Error: " + err); return; }
    apiGet("profile", user.id, function (err, profile) {
        if (err) { console.log("Error: " + err); return; }
        apiGet("orders", profile.id, function (err, orders) {
            if (err) { console.log("Error: " + err); return; }
            console.log("Got " + orders.resource + " #" + orders.id);
        });
    });
});
// -> Got orders #42

// Example 4: error-first with a FAILING step - see the chain
// stop at the error instead of continuing
function mayFail(stepName, callback) {
    setTimeout(function () {
        if (stepName === "payment") {
            callback("payment gateway down", null);   // FAILURE
        } else {
            callback(null, stepName + " ok");
        }
    }, 200);
}
mayFail("login", function (err, r1) {
    if (err) { console.log("STOP at login: " + err); return; }
    mayFail("payment", function (err, r2) {
        if (err) { console.log("STOP at payment: " + err); return; }
        mayFail("email", function (err, r3) {
            if (err) { console.log("STOP at email: " + err); return; }
            console.log("All steps passed");
        });
    });
});
// -> STOP at payment: payment gateway down
// (login succeeded, payment failed, email never ran)

// =============================================================
//  SECTION 4 - ADVANCED EXAMPLE
//  The COMPLETE runnable version of the teacher's flow.
//  All 10 API functions are mocked here with setTimeout, so
//  the whole file can run and print the full happy path.
// =============================================================

function mockLoginUser(email, password, callback) {
    setTimeout(function () {
        if (email && password) {
            callback(null, { id: 101, email: email });
        } else {
            callback("invalid credentials", null);
        }
    }, 100);
}
function mockGetUserProfile(id, callback) {
    setTimeout(function () { callback(null, { id: id, name: "Pramod" }); }, 100);
}
function mockGetUserOrders(id, callback) {
    setTimeout(function () { callback(null, [{ id: 9001 }]); }, 100);
}
function mockGetOrderDetails(orderId, callback) {
    setTimeout(function () {
        callback(null, { id: orderId, paymentId: "pay_1", shippingId: "ship_1", productId: "prod_1" });
    }, 100);
}
function mockGetPaymentDetails(paymentId, callback) {
    setTimeout(function () { callback(null, { id: paymentId, amount: 49.99 }); }, 100);
}
function mockGetShippingDetails(shippingId, callback) {
    setTimeout(function () { callback(null, { id: shippingId, carrier: "DHL" }); }, 100);
}
function mockGetProductDetails(productId, callback) {
    setTimeout(function () { callback(null, { id: productId, name: "Wireless Mouse" }); }, 100);
}
function mockSendConfirmationEmail(email, order, payment, shipping, product, callback) {
    setTimeout(function () { callback(null, { sent: true, to: email }); }, 100);
}
function mockUpdateNotificationStatus(id, callback) {
    setTimeout(function () { callback(null, { updated: true }); }, 100);
}
function mockGenerateReport(user, profile, order, payment, shipping, product, callback) {
    setTimeout(function () {
        callback(null, "REPORT for " + user.email + " | " + product.name + " | $" + payment.amount);
    }, 100);
}

// The same 10-step chain, now calling the mock functions.
// It proves the pattern works end-to-end.
// NOTE: this section sits AFTER the original code, which
// crashes with ReferenceError: loginUser is not defined, so
// the mock chain only runs if you comment out the original
// call at the top (lines 17-132). Run it then - expected
// output (about 1 second later):
mockLoginUser("pramod@example.com", "password123", function (loginError, user) {
    if (loginError) { console.log("Login failed:", loginError); return; }
    console.log("User logged in:", user.id);

    mockGetUserProfile(user.id, function (profileError, profile) {
        if (profileError) { console.log("Failed to get profile:", profileError); return; }
        console.log("Profile received");

        mockGetUserOrders(user.id, function (ordersError, orders) {
            if (ordersError) { console.log("Failed to get orders:", ordersError); return; }
            console.log("Orders received");

            mockGetOrderDetails(orders[0].id, function (orderError, order) {
                if (orderError) { console.log("Failed to get order:", orderError); return; }
                console.log("Order details received");

                mockGetPaymentDetails(order.paymentId, function (paymentError, payment) {
                    if (paymentError) { console.log("Failed to get payment:", paymentError); return; }
                    console.log("Payment details received");

                    mockGetShippingDetails(order.shippingId, function (shippingError, shipping) {
                        if (shippingError) { console.log("Failed to get shipping:", shippingError); return; }
                        console.log("Shipping details received");

                        mockGetProductDetails(order.productId, function (productError, product) {
                            if (productError) { console.log("Failed to get product:", productError); return; }
                            console.log("Product details received");

                            mockSendConfirmationEmail(
                                user.email, order, payment, shipping, product,
                                function (emailError, emailResult) {
                                    if (emailError) { console.log("Failed to send email:", emailError); return; }
                                    console.log("Confirmation email sent");

                                    mockUpdateNotificationStatus(user.id, function (notificationError, result) {
                                        if (notificationError) { console.log("Failed to update notification:", notificationError); return; }
                                        console.log("Notification status updated");

                                        mockGenerateReport(
                                            user, profile, order, payment, shipping, product,
                                            function (reportError, report) {
                                                if (reportError) { console.log("Failed to generate report:", reportError); return; }
                                                console.log("Everything completed!");
                                                console.log(report);
                                            }
                                        );
                                    });
                                }
                            );
                        });
                    });
                });
            });
        });
    });
});
// Expected output (about 1 second later):
//   User logged in: 101
//   Profile received
//   Orders received
//   Order details received
//   Payment details received
//   Shipping details received
//   Product details received
//   Confirmation email sent
//   Notification status updated
//   Everything completed!
//   REPORT for pramod@example.com | Wireless Mouse | $49.99

// =============================================================
//  SECTION 5 - COMMON BEGINNER MISTAKES
//  MISTAKE 1: forgetting the `return` after logging an error -
//     the chain continues with broken data.
//     Wrong:  if (err) { console.log(err); }  // keeps going!
//     Right:  if (err) { console.log(err); return; }
//  MISTAKE 2: mixing up the error-first order and checking
//     `result` before `error` - always check error FIRST.
//  MISTAKE 3: calling the callback twice (once for error,
//     once for success) - the next step runs twice.
//  MISTAKE 4: expecting `return` inside a callback to stop
//     the OUTER function - it only stops that callback.
//  MISTAKE 5: thinking 10 levels of nesting is normal - it is
//     the #1 sign to switch to Promises or async/await.
// =============================================================

// =============================================================
//  SECTION 6 - BEST PRACTICES
//  * ALWAYS use the error-first convention in Node.js:
//    callback(error, result) - error is null on success.
//  * Always `return` after handling an error, so the chain
//    stops instead of continuing with null data.
//  * Call the callback exactly once, in the completion path.
//  * Split steps into small named functions (openBrowser,
//    fetchProfile) so the flow reads like a test case.
//  * This exact flow is why Promises and async/await exist -
//    they flatten 10 levels into 10 lines. Next chapters.
// =============================================================

// =============================================================
//  SECTION 7 - JAVA <-> JAVASCRIPT COMPARISON
//  The error-first callback is Node's answer to Java's
//  checked exceptions - a way to HAND the error to the caller
//  instead of throwing it.
//
//  | Concept            | JavaScript                | Java                              |
//  |--------------------|---------------------------|-----------------------------------|
//  | Error handling     | callback(err, data)       | try / catch / throw               |
//  | Must handle error? | Convention, not enforced  | Enforced (checked exceptions)     |
//  | Async result       | callback(result)          | CompletableFuture<T>              |
//  | Chain steps        | nested callbacks / .then  | future.thenCompose(...)           |
//  | Stop on error      | if (err) { return; }      | throw propagates up               |
//
//  Similarities: both pass results and errors between async
//  steps; both evolved into chainable APIs.
//  Differences: Java ENFORCES handling checked exceptions at
//  compile time; JavaScript relies on the developer following
//  the error-first convention. Java futures use generics
//  (CompletableFuture<User>); JS callbacks pass anything.
// =============================================================

// =============================================================
//  SECTION 8 - INTERVIEW QUESTIONS
//  Q1 (Beginner): What is the error-first callback pattern?
//     A: callback(error, result) - if error is not null,
//        something failed; result is only valid when error
//        is null.
//  Q2 (Beginner): Why does every callback in the chain start
//     with an if (error) check?
//     A: To stop the chain early - continuing with a failed
//        result would crash or corrupt the flow.
//  Q3 (Intermediate): Why is this file called "callback hell"?
//     A: 10 dependent async steps = 10 nested levels. Hard to
//        read, debug, and extend.
//  Q4 (Intermediate): What happens if you forget `return`
//     after logging the error?
//     A: The callback keeps executing with null/undefined data
//        and the next API is called with garbage.
//  Q5 (Senior SDET): How would you test this flow today?
//     A: Mock each API with controlled responses, or use
//        Playwright request interception (page.route) - and
//        write the flow with async/await so failures and
//        assertions are readable.
// =============================================================

// =============================================================
//  SECTION 9 - PRACTICE EXERCISES
//  3 EASY:
//    1. Write getUser(callback) that calls
//       callback(null, {id: 1}) after 200 ms, and print the id.
//    2. Write a step that calls callback("boom", null) and
//       handle it with if (err) { return; }.
//    3. Predict: if login succeeds but profile fails, which
//       messages print? Test with Example 4's pattern.
//  2 MEDIUM:
//    4. Add an 11th step mockSendSms(user.id, callback) to the
//       runnable chain, after the notification step.
//    5. Rewrite Example 3's apiGet chain as a Promise chain.
//  1 HARD:
//    6. Refactor the whole 10-step flow into async/await:
//       write promisified versions of the mock functions and
//       flatten the entire chain into one async function with
//       try/catch - keep the same messages.
// =============================================================

// =============================================================
//  SECTION 10 - MINI QUIZ (answers at the end)
//  1. In callback(err, data), success means err is:
//     a) "error"  b) null  c) false                         -> b
//  2. What does `return` do after logging an error?
//     a) exits the program  b) stops THIS callback, ending
//     the chain  c) retries the step                        -> b
//  3. How many steps are in the original chain?
//     a) 4  b) 7  c) 10                                     -> c
//  4. The functions loginUser, getUserProfile are:
//     a) defined below  b) imported from an API (not defined
//     in this file)  c) built-in JS functions               -> b
//  5. The modern replacement for this nesting is:
//     a) more callbacks  b) async/await / Promises
//     c) longer timeouts                                    -> b
// =============================================================

// =============================================================
//  SECTION 11 - REAL-TIME AUTOMATION USAGE (SDET)
//  * This IS a real backend flow: login -> profile -> orders
//    -> payment -> shipping -> email - exactly what an e-
//    commerce API test exercises.
//  * API automation (Supertest, Playwright request, Axios)
//    follows the same sequence but with async/await:
//      const login = await request.post("/login");
//      const orders = await request.get("/orders");
//  * Mocks like Section 4's are how SDETs test without a real
//    backend: stub each endpoint with fixed responses.
//  * Reading legacy callback code (old Node services, Express
//    middleware, fs APIs) is still a daily skill in real
//    repos - knowing the pattern is required, not optional.
// =============================================================

// =============================================================
//  SECTION 12 - REVISION NOTES (one page)
//  * Error-first: callback(error, result) - check error first.
//  * Always return after handling an error.
//  * 10 dependent async steps = 10 nested levels = callback
//    hell.
//  * Each step needs the previous step's result, so nesting
//    is the only callback way to sequence them.
//  * The API functions live outside this file - the file
//    teaches the calling pattern.
//  * Fix: Promises (.then) then async/await (flat + try/catch).
//  * Real use: e-commerce order flows, legacy Node services,
//    Express middleware, API test design.
// =============================================================
