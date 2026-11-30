# Treasure Hunter: starter files

Starter files for the CIS 131 Week 14 Certiport review project. The project is a grid-based treasure game built in 12 guided steps. Each step reviews skills from the Certiport IT Specialist JavaScript exam (ITS OD 302).

The step-by-step instructions are in the Week 14 - Certiport Review Game page in Canvas. This repository holds only the starting files.

## Files

| File | Purpose |
|------|---------|
| `index.html` | The page. Steps 1, 3 and 6 add attributes and an internal script here. |
| `style.css` | All styling. Complete already; nothing to change. |
| `game.js` | The game code. Each function has a TODO that a step fills in. |
| `scratch.html` | A separate page for the Step 12 experiments (`document.write`, `eval`, comparing `innerHTML`, `innerText` and `textContent`). |
| `check.html` | The self-checker. Opens in a browser and tests `index.html` and `game.js` (see Checking the work). |
| `README.md` | This file. The exam notes at the bottom are filled in during Step 12. |

## Getting the files

1. Click the green **Code** button, then **Download ZIP**.
2. Unzip the folder somewhere easy to find, such as the Documents folder.
3. Open the folder in VS Code.

No installation, server, or Git is needed. The project runs by opening `index.html` in a browser (double-click the file).

## Working through the steps

1. Follow the Canvas page one step at a time. Each step names the file and the function to change.
2. Save the file, then reload `index.html` in the browser and press F12 to read the Console.
3. Compare the result with the "It works when" list for that task before moving on.

## Checking the work

`check.html` is a self-checker included in this folder. Double-click it to open it in a browser, type a full name, choose `index.html` and `game.js` from the project folder, and click Run the checks. It names anything that does not work yet and shows a completion code for every step that passes. The name must be typed exactly as it appears in Canvas, because the codes belong to that name. After a run, the checker prints a submission line to paste into the Canvas submission. Nothing is uploaded; the files are read on the local computer. The Canvas page Treasure Hunter: Check My Work has the full instructions.

## Rules for this project

- Plain HTML, CSS and JavaScript only. No libraries or frameworks.
- Classes (`class`) are not used in this project. Objects are built with object literals and functions.
- Each step builds on the one before it. Complete the steps in order.

---

# Exam notes (Step 12)

Short written answers, 1 to 3 sentences each. Answers go under each question.

Short written answers, 1 to 3 sentences each. Answers go under each question.

## 1. Internal vs. external scripts
What is one advantage of each? What happened in Step 1 when the internal script block was placed after the external script tag?

Answer:

## 2. GET vs. POST
How does form data travel with each method? What does the form's `action` attribute control, and what is its value in this game? What did `event.preventDefault()` stop? Which method suits a login form, and why? Which of the two is cached and kept in the browser history?

Answer:

## 3. document.write
What happened when `document.write` ran after the page had finished loading (see scratch.html)? Why is it avoided in modern code?

Answer:

## 4. noscript
When is the `<noscript>` content in index.html displayed?

Answer:

## 5. eval()
What did `eval("2 + 3 * 4")` return? Why is `eval()` risky with user input?

Answer:

## 6. Breakpoints and debugger
What values were visible in the Scope panel when execution paused at the `debugger` statement in `movePlayer`?

Answer:

## 7. Naming and comments
List three naming conventions used in this project (for example, for variables, constants and functions), with one example of each.

Answer:

## 8. Reserved keywords
Name three reserved words found in game.js that cannot be used as variable names.

Answer:

## 9. innerHTML, innerText and textContent
A paragraph contains `<span>Hello <span style="display: none;">World</span></span>` (scratch.html, part D). What does each of the three properties return, and why do they differ?

Answer:
