# Learning JavaScript & TypeScript (3x)

A personal learning repository for **JavaScript** and **TypeScript**, built for learners coming from a **Java / SDET** background.

The goal of this repo is to grow from JavaScript fundamentals to **Senior SDET / Automation Engineer**, with every concept explained, practiced, compared to Java where useful, and connected to real-world test automation.

---

## Learning Path

```text
JavaScript Fundamentals
        ↓
Intermediate JavaScript
        ↓
Advanced JavaScript
        ↓
Asynchronous JavaScript
        ↓
TypeScript
        ↓
Node.js
        ↓
API Automation
        ↓
Playwright
        ↓
Cypress
        ↓
Selenium JavaScript
        ↓
Automation Frameworks
        ↓
Framework Architecture
        ↓
Reusable Utilities
        ↓
Test Data Management
        ↓
Design Patterns
        ↓
CI/CD
        ↓
Enterprise Automation
        ↓
Senior SDET / Automation Engineer
```

---

## How This Repository Works

- **One folder per chapter**, numbered in recommended learning order (`NN_Chapter_TopicName`).
- **One file per concept** — the filename is the primary topic.
- **Original teacher code is preserved** in each lesson file (look for the `YOUR ORIGINAL CODE (preserved)` section).
- **AI study guides** are added below the original code following [`AI-JavaScript-Teacher-Prompt.md`](./AI-JavaScript-Teacher-Prompt.md): explanations, beginner-to-advanced examples, Java ↔ JavaScript comparison, best practices, common mistakes, interview questions (Beginner / Intermediate / Senior SDET), practice exercises, mini quiz, real project usage, and revision notes.
- **`JS_Programs/`** holds standalone most-asked interview programs.
- **`IQ_Notes/`** holds quick revision notes and interview reference sheets.
- **`00_GenAI/`** holds GenAI / framework-creation notes.

### Running the code

```bash
# Run any JavaScript lesson or program
node 01_Chapter_JS_Basics/HelloWorld.js

# Run an interview program
node JS_Programs/ReverseString.js
```

TypeScript lessons are type-checked using the root `tsconfig.json` (`strict` mode enabled).

---

## Repository Structure

| Folder | Topic | Status |
|---|---|---|
| `00_GenAI` | GenAI notes (Selenium framework creation) | Notes |
| `01_Chapter_JS_Basics` | JS basics — Hello World | Completed |
| `02_Chapter_JS_Concepts` | `let` / `const` concepts + practice | Completed |
| `03_Chapter_Identifiers` | Identifier rules + practice | Completed |
| `04_Chapter_Literal` | Literals + practice | Completed |
| `05_Chapter_Operators` | Operators (arithmetic, assignment, comparison, logical, ternary, etc.) + practice | Completed |
| `06_Chapter_If_Else` | If / Else statements | Completed |
| `07_Chapter_Switch` | Switch & flow statements | Completed |
| `08_Chapter_UserInput` | User input using `fs` | Completed |
| `09_Chapter_Loops` | Loops & for-loop variants | Completed |
| `10_Chapter_Arrays` | Arrays (creation, access, copy, add/remove, searching, checking, slicing, sorting, iteration, transform, concat, destructuring) | Completed |
| `11_Chapter_Funtions` | Functions (types, expressions, arrows, spread, return, hoisting, var/let/const) | Completed |
| `12_Chapter_Fn_Closure` | Scope & closures | Completed |
| `13_Chapter_String` | Strings, searching, extraction, functions + cheat sheet | Completed |
| `14_Chapter_Objects` | Objects, call by reference/value, config | Completed |
| `15_Chapter_MultiDimensionalArrays` | Multi-dimensional arrays & pattern printing | Completed |
| `16_Chapter_Callback` | Callbacks & callback hell | Completed |
| `17_Chapter_Promise` | Promises (`all`, `allSettled`, `race`, `finally`, real API usage) | Completed |
| `18_Chapter_Async_Await` | Async / Await (sequential, parallel, retry, Playwright example) | Completed |
| `19_Export_Import` | Modules — export / import (utils, logger, testutil) | Completed |
| `20_Class_Object_OOPs` | Classes & objects, public/private, static | Completed |
| `21_OOPs_Ecapsulation` | Encapsulation | Completed |
| `22_OOPs_Inheritance` | Inheritance (single, multiple, multi-level, hierarchical) | Completed |
| `23_OOPs_Polymorphism` | Polymorphism (method overriding) | Completed |
| `24_OOPs_Interview` | OOP interview questions, exercises (EX1–EX5), TypeScript snippets | Completed |
| `25_Typescript` | TypeScript basics, types, functions, objects | Completed (note: `189.ts` missing) |
| `26_OOPs_TS_Abstractions` | Interfaces (5 lessons) + interface implementation | Completed |
| `27_Typescript_ENUM` | Enums + real examples (Playwright, API) | Completed |
| `28_Typescript_Generic` | Generics, generic classes, API responses | Completed |
| `29_Typescript_PRIVATE_PUBLIC_PROTECTED` | Access modifiers, Page Object Model, `readonly` | Completed |
| `30_*` | Chapter number not created yet | Pending |
| `31_Typescript_Abstract_Class` | Abstract classes | Completed |
| `JS_Programs` | Most-asked JS interview programs | In progress |
| `IQ_Notes` | Quick revision notes (data types, hoisting, identifiers, VS Code shortcuts) | Ongoing |

---

## Practice

### Completed

- [x] Chapter lessons for JS fundamentals (chapters 01–15)
- [x] Advanced JS — callbacks, promises, async/await (chapters 16–18)
- [x] Modules & OOP in JavaScript (chapters 19–24)
- [x] TypeScript chapters (25–29 and 31)
- [x] Practice files for early chapters:
  - [x] `02_Chapter_JS_Concepts/LetConcept-practice.js`
  - [x] `03_Chapter_Identifiers/Identifiers_rules_practice.js`
  - [x] `04_Chapter_Literal/literals-practice.js`
  - [x] `05_Chapter_Operators/Arthemetic_Opertor_pracatice.js`
  - [x] `05_Chapter_Operators/Assignment_Operator_practice.js`
  - [x] `05_Chapter_Operators/Increment_Decrement_Operator_practice.js`
  - [x] `05_Chapter_Operators/comparasion_Operator_practice.js`
  - [x] `05_Chapter_Operators/dataTypes_practice.js`
- [x] OOP interview exercises:
  - [x] `24_OOPs_Interview/EX1.js` — Bug class
  - [x] `24_OOPs_Interview/EX2.js` — Environment class (constructor defaults)
  - [x] `24_OOPs_Interview/EX3.js` — User class
  - [x] `24_OOPs_Interview/EX4.js` — Method chaining
  - [x] `24_OOPs_Interview/EX5.js` — Multi-level inheritance with `super`
- [x] Most-asked JS programs — 7 completed in `JS_Programs/` (see list below)
- [x] IQ notes: data types, hoisting, identifier rules, Windows VS Code shortcuts
- [x] GenAI note: Selenium framework creation

### Pending

- [ ] Create the missing **chapter 30** folder (numbering jumps from 29 to 31)
- [ ] Check/fill `25_Typescript/189.ts` (numbering skips 189)
- [ ] Dedicated `*-practice.js` files for chapters 06–31 (only chapters 02–05 have practice files so far)
- [ ] Complete the pending **JS most-asked programs** list below
- [ ] More IQ notes (e.g., closures, promises/async, event loop, `this`, OOP, TypeScript)
- [ ] Advanced roadmap topics not yet started:
  - [ ] Node.js
  - [ ] API Automation
  - [ ] Playwright
  - [ ] Cypress
  - [ ] Selenium JavaScript
  - [ ] Automation Frameworks
  - [ ] Framework Architecture
  - [ ] Reusable Utilities
  - [ ] Test Data Management
  - [ ] Design Patterns
  - [ ] CI/CD
  - [ ] Enterprise Automation

---

## JS Most-Asked Programs

All completed programs live in [`JS_Programs/`](./JS_Programs).

### Completed

| # | Program | File |
|---|---|---|
| 1 | Even or Odd | [`Even_or_Odd.js`](./JS_Programs/Even_or_Odd.js) |
| 2 | Reverse a String | [`ReverseString.js`](./JS_Programs/ReverseString.js) |
| 3 | Palindrome Check | [`Palandrome.js`](./JS_Programs/Palandrome.js) |
| 4 | Prime or Not | [`Prime_or_Not.js`](./JS_Programs/Prime_or_Not.js) |
| 5 | Factorial (recursion + iteration) | [`Find_a_Factorial.js`](./JS_Programs/Find_a_Factorial.js) |
| 6 | Largest of Three Numbers | [`Largest_of_Three_Numbers.js`](./JS_Programs/Largest_of_Three_Numbers.js) |
| 7 | Count Vowels & Consonants | [`Find_vowels_Constants.js`](./JS_Programs/Find_vowels_Constants.js) |

> `JS_Programs/useStrict.js` is a `"use strict"` demo, not an interview program.

### Pending

- [ ] Fibonacci series
- [ ] Swap two numbers (with / without a third variable)
- [ ] FizzBuzz
- [ ] Sum of digits of a number
- [ ] Reverse a number
- [ ] Palindrome number
- [ ] Armstrong number
- [ ] Count frequency of each character in a string
- [ ] Count number of words in a sentence
- [ ] Check if a string contains only digits
- [ ] Remove duplicate characters from a string
- [ ] Remove duplicates from an array
- [ ] Find duplicate elements in an array
- [ ] Find the first non-repeating character
- [ ] Check if two strings are anagrams
- [ ] Find the longest word in a sentence
- [ ] Capitalize the first letter of each word
- [ ] Find largest and smallest element in an array
- [ ] Find second largest number in an array
- [ ] Find missing number in an array (1 to n)
- [ ] Merge two sorted arrays
- [ ] Find intersection / union of two arrays
- [ ] Move all zeros to the end of an array
- [ ] Flatten a nested array
- [ ] Bubble sort
- [ ] Binary search
- [ ] GCD / LCM of two numbers
- [ ] Leap year check
- [ ] Power of a number
- [ ] String compression (e.g., `aabbbcc` → `a2b3c2`)
- [ ] Two Sum (find pair with given sum)
- [ ] Rotate an array by k positions

---

## Key Files

| File | Purpose |
|---|---|
| [`AI-JavaScript-Teacher-Prompt.md`](./AI-JavaScript-Teacher-Prompt.md) | Master teaching prompt that defines how every lesson is enhanced (study-guide structure, Java comparison, SDET interview prep, practice, etc.) |
| [`tsconfig.json`](./tsconfig.json) | TypeScript configuration (strict mode) |
| [`IQ_Notes/IQPromt`](./IQ_Notes/IQPromt) | Prompt template used to generate IQ note `.md` files |
| [`IQ_Notes/commands_win.md`](./IQ_Notes/commands_win.md) | VS Code shortcuts cheat sheet (Windows) |
| [`00_GenAI/Ricepot_SeleniumFrameworkCreation.md`](./00_GenAI/Ricepot_SeleniumFrameworkCreation.md) | GenAI-assisted Selenium framework creation notes |
