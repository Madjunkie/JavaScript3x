// =============================================================
//  TOPIC: OBJECTS — A BIG REAL-WORLD USER OBJECT (NESTED DATA)
//  This is EXACTLY what an API response looks like!
//  An object can hold:
//    - primitives  (string, number, boolean, null)
//    - arrays      (languages, hobbies, skills, education...)
//    - other objects (address, employment, family, preferences...)
//    - functions   (getIntroduction, getFullAddress)
//  This is called NESTED data: objects inside objects.
// =============================================================

// Synthetic training fixture: all personal details and identifiers are fictional.
const user = {
    id: 1001,
    username: "pramod_dutta",
    firstName: "Pramod",
    middleName: null,
    lastName: "Dutta",
    fullName: "Pramod Dutta",
    age: 65,
    dateOfBirth: "1961-04-15",
    gender: "Male",
    email: "pramod.dutta@example.com",
    alternateEmail: "pramod.work@example.com",
    phone: "+91-98765-43210",
    isActive: true,
    isEmailVerified: true,
    profilePicture: "https://example.com/images/pramod.jpg",

    address: {
        houseNumber: "42B",
        street: "MG Road",
        landmark: "Near Central Park",
        city: "Bengaluru",
        state: "Karnataka",
        postalCode: "560001",
        country: "India",
        coordinates: {
            latitude: 12.9716,
            longitude: 77.5946,
        },
    },

    permanentAddress: {
        village: "Rampur",
        district: "Patna",
        state: "Bihar",
        postalCode: "800001",
        country: "India",
    },

    languages: ["English", "Hindi", "Bengali"],
    hobbies: ["Reading", "Travelling", "Gardening", "Photography"],
    skills: [
        "JavaScript",
        "Playwright",
        "API Testing",
        "SQL",
        "Git",
    ],

    education: [
        {
            degree: "Bachelor of Technology",
            specialization: "Computer Science",
            institution: "Delhi Technical University",
            graduationYear: 1983,
            grade: "8.4 CGPA",
        },
        {
            degree: "Master of Business Administration",
            specialization: "Information Systems",
            institution: "Indian Institute of Management",
            graduationYear: 1987,
            grade: "Distinction",
        },
    ],

    employment: {
        company: "Tech Solutions Pvt. Ltd.",
        jobTitle: "Senior QA Architect",
        department: "Quality Engineering",
        employeeId: "EMP-2048",
        employmentType: "Full-time",
        joiningDate: "2015-06-01",
        annualSalary: 1800000,
        currency: "INR",
        isRemote: true,
        officeDays: ["Monday", "Wednesday"],
        manager: {
            name: "Ananya Sharma",
            email: "ananya.sharma@example.com",
        },
    },

    workExperience: [
        {
            company: "Quality Labs",
            role: "Test Engineer",
            from: 1987,
            to: 1995,
        },
        {
            company: "Automation Systems",
            role: "QA Manager",
            from: 1995,
            to: 2015,
        },
    ],

    family: {
        maritalStatus: "Married",
        spouse: {
            name: "Sunita Dutta",
            age: 61,
        },
        children: [
            { name: "Rahul Dutta", age: 34, occupation: "Software Engineer" },
            { name: "Neha Dutta", age: 30, occupation: "Doctor" },
        ],
        emergencyContact: {
            name: "Rahul Dutta",
            relationship: "Son",
            phone: "+91-99887-76655",
        },
    },

    socialMedia: {
        linkedIn: "https://example.com/profiles/pramod-dutta",
        github: "https://example.com/profiles/pramod-dutta",
        twitter: "https://example.com/profiles/pramod-dutta",
    },

    preferences: {
        theme: "dark",
        language: "English",
        timezone: "Asia/Kolkata",
        notifications: {
            email: true,
            sms: false,
            push: true,
        },
        favoriteColors: ["Blue", "Black", "Green"],
    },

    bankAccounts: [
        {
            bankName: "Example Bank",
            accountType: "Savings",
            accountNumber: "XXXX-XXXX-4821",
            isPrimary: true,
        },
    ],

    documents: {
        panCard: "ABCDE1234F",
        passportNumber: "P1234567",
        drivingLicense: "KA01-2020-1234567",
    },

    loginHistory: [
        { date: "2026-08-08T09:30:00Z", device: "MacBook Pro", success: true },
        { date: "2026-08-07T17:45:00Z", device: "iPhone", success: true },
    ],

    createdAt: "2024-01-10T10:00:00Z",
    updatedAt: "2026-08-08T09:30:00Z",
    lastLoginAt: "2026-08-08T09:30:00Z",

    getIntroduction() {
        return `Hi, I am ${this.fullName}, a ${this.employment.jobTitle} from ${this.address.city}.`;
    },

    getFullAddress() {
        return `${this.address.houseNumber}, ${this.address.street}, ${this.address.city}, ${this.address.state} - ${this.address.postalCode}`;
    },
};

// =============================================================
//  YOUR ORIGINAL CODE (preserved) — outputs
// =============================================================

console.log(user);
console.log(user.getIntroduction());
console.log(user.getFullAddress());

// =============================================================
//  SECTION 1 - HOW TO REACH INTO NESTED DATA (dot by dot)
//  Think: go down one level at a time with a dot.
//  user -> address -> city     =>   user.address.city
// =============================================================

console.log("Name:", user.firstName + " " + user.lastName);
console.log("City:", user.address.city);
console.log("Latitude:", user.address.coordinates.latitude);
console.log("Job title:", user.employment.jobTitle);
console.log("Manager email:", user.employment.manager.email);
console.log("First skill:", user.skills[0]);
console.log("First child:", user.family.children[0].name);

// =============================================================
//  SECTION 2 - WORKING WITH ARRAYS OF OBJECTS
//  education is an array; each item is an object.
//  Use [index] to pick the object, then .key to pick the value.
// =============================================================

console.log("Degree #1:", user.education[0].degree);
console.log("Graduation year #2:", user.education[1].graduationYear);
console.log("Job 1 role:", user.workExperience[0].role);

// Loop through the whole array (SDET-favorite)
user.education.forEach(function (edu) {
    console.log("Studied:", edu.degree, "at", edu.institution, "(" + edu.graduationYear + ")");
});

// =============================================================
//  SECTION 3 - READING BOOLEANS & OPTIONAL VALUES
//  user.preferences.notifications.sms is false.
//  user.middleName is null -> shows null.
// =============================================================

console.log("SMS on?", user.preferences.notifications.sms);
console.log("Middle name:", user.middleName);

// =============================================================
//  SECTION 4 - HELPER METHODS (this)
//  Inside an object, `this` means "this object".
//  this.fullName -> user.fullName
// =============================================================

console.log(user.getIntroduction()); // Hi, I am Pramod Dutta...
console.log(user.getFullAddress());  // 42B, MG Road, Bengaluru...

// =============================================================
//  SECTION 5 - KEY PRACTICAL TRICK: LOGIN CHECK
//  In Playwright/Cypress, after a login API call you might check:
//  user.isEmailVerified === true, or read user.email to log in.
//  This nested-object shape is EXACTLY what real APIs return.
// =============================================================

console.log("Email verified?", user.isEmailVerified);
console.log("Active?", user.isActive);

// =============================================================
//  SECTION 6 - BEGINNER EXAMPLES
// =============================================================

// Example 1: read a value 2 levels deep
let student = {
    name: "Riya",
    marks: { math: 90, science: 85 }
};
console.log(student.marks.math);      // 90

// Example 2: update a nested value
student.marks.science = 95;
console.log(student.marks.science);   // 95

// Example 3: add a new nested object
student.contact = { email: "riya@test.com" };
console.log(student.contact.email);   // riya@test.com

// =============================================================
//  SECTION 7 - INTERMEDIATE EXAMPLES
// =============================================================

// Example 4: array of objects - find one with a loop
let team = [
    { name: "John", role: "SDET" },
    { name: "Neha", role: "Dev" }
];
team.forEach(function (member) {
    console.log(member.name + " -> " + member.role);   // both members
});

// Example 5: optional chaining (safe deep access, modern JS)
console.log(user.address?.postalCode);        // 560001
console.log(user.address?.planet?.name);      // undefined (no crash!)

// =============================================================
//  SECTION 8 - ADVANCED EXAMPLE
//  Flatten / map nested data into a clean report
// =============================================================

let report = user.education.map(function (edu) {
    return edu.degree + " (" + edu.graduationYear + ")";
});
console.log(report);   // [ 'Bachelor of Technology (1983)', 'Master of Business Administration (1987)' ]

// =============================================================
//  BEST PRACTICES
//  * Always use optional chaining (?.) when reading deep values
//    from API responses - avoids crash if a key is missing.
//  * Prefer dot notation; use bracket for dynamic keys.
//  * Use .map / .forEach for arrays of objects instead of raw loops.
//  * Keep methods (functions) inside the object for related behavior.
// =============================================================

// =============================================================
//  COMMON BEGINNER MISTAKES
//  MISTAKE 1: user.address.city.name on a missing key -> crash.
//     Correct: user.address?.city?.name
//  MISTAKE 2: accessing an array item wrong: user.skills.0  -> syntax error.
//     Correct: user.skills[0]
//  MISTAKE 3: forgetting the () when calling a method:
//     user.getIntroduction  (function, not result!)
//     Correct: user.getIntroduction()
// =============================================================

// =============================================================
//  INTERVIEW QUESTIONS
//  Beginner: How do you access nested data like city?
//  Answer: user.address.city (go down with dots).
//  Intermediate: How do you loop over an array of objects?
//  Answer: arr.forEach(item => ...) or arr.map(...).
//  Senior SDET: How do you safely read deep API data?
//  Answer: optional chaining ?., null checks, or a get() helper.
// =============================================================

// =============================================================
//  PRACTICE EXERCISES
//  3 EASY:
//    1. Print user.family.spouse.name.
//    2. Print the 2nd language from user.languages.
//    3. Print the city from permanentAddress.
//  2 MEDIUM:
//    4. Loop user.workExperience and print company + role.
//    5. Add a new education entry and print the new array length.
//  1 HARD:
//    6. Write a function that takes user and returns a string:
//       "Pramod works as Senior QA Architect at Tech Solutions Pvt. Ltd."
// =============================================================

// =============================================================
//  MINI QUIZ (answers at the end)
//  1. user.address.city gives: a) "Bengaluru" b) error c) undefined -> a
//  2. user.skills[0] is: a) "JavaScript" b) "Playwright" c) error   -> a
//  3. user.address?.planet?.name gives: a) undefined b) crash c) "" -> a
//  4. education is: a) object b) array of objects c) string          -> b
//  5. this inside a method refers to: a) the object b) the array
//     c) nothing                                                   -> a
// =============================================================

// =============================================================
//  REAL PROJECT USAGE (SDET)
//  * API tests: response.body is a nested object; assert
//    response.body.data.user.email.
//  * Playwright: page.locator() returns object; config is object.
//  * Cypress: cy.request().then(res => res.body.address.city).
//  * Node.js: API controllers return nested JSON objects.
//  * Automation frameworks: environment config, user test data.
// =============================================================

// =============================================================
//  REVISION NOTES (one page)
//  * Object can hold primitives, arrays, objects, functions.
//  * Nested access: go level by level with dots: a.b.c.
//  * Arrays of objects: arr[i].key to read, forEach/map to loop.
//  * Optional chaining ?. prevents crashes on missing keys.
//  * Methods live inside the object and use `this` to reach data.
//  * API responses are nested objects - learn to read them fast.
//  * Real use: user profiles, API responses, configs, test data.
// =============================================================
