# Lab: Developing and Testing a "Calculator" using Automated Tests

## Objective

For this lab, we will create a new Next 15 app that contains a simple "Calculator" component. This code will be added to Github and to ensure it's correctness, E2E testing will be used when code is pushed to the repository.

## Submission

Once you have completed the lab, compress (.zip) the folder (without node_modules to save space) and upload it here - Github Links, etc are not required. Note: It does not have to be perfect to receive full marks - just try your best and have fun!

---

## Setup

### Create a new Next.js app

Run:

```bash
npx create-next-app@15 my-app --use-npm
```

When prompted, answer:

```
? Would you like to use TypeScript? … No
? Which linter would you like to use? › ESLint
? Would you like to use Tailwind CSS? … No
? Would you like your code inside a `src/` directory? … No
? Would you like to use App Router? (recommended) … No
? Would you like to use Turbopack? (recommended) … No
? Would you like to customize the import alias (`@/*` by default)? … No
```

### Change to your app directory:

```bash
cd my-app
```

- Install necessary library / configurations to use Cypress (E2E) Testing: Week 11 (E2E Testing)
  - **NOTE:** This includes using Cypress to create the default "template spec" (`cypress/e2e/spec.cy.js`) - we will edit this later
- Finally, wipe out all content in `pages/index.js` leaving only the "Home" component definition with an empty JSX fragment (`<>...</>`)

---

## Instructions

With our new Next.js app ready to go, we can now proceed to create a single component to be viewed on "Home". To begin:

- Create a new **"components"** folder
- Within this components folder, create a simple **"Calculator.js"** component according to the following specification:

> Note: you can design the calculator however you wish on the page, including using external ui libraries, etc.

- The calculator must have **10 buttons** for the digits 0 through 9.
- There must be **one equals (=) button**.
- Include **one button each** for the four basic arithmetic operations: divide (`/`), multiply (`*`), add (`+`), and subtract (`-`).
- The calculator should have a **read-only display field** that shows the numbers and operators as the user types them.
- The calculator should include **one clear (C) button** that resets the display field / calculation to 0.
- When the user clicks the equals button, the display should update to show the **final computed result**, replacing what was typed.
  - **HINT:** You can evaluate a string of operations using `eval`, ie `eval("1+2+3+4");` will return `10`.
- The component should **manage the display state** and button clicks to build and evaluate the arithmetic expression accordingly.

Finally, once your calculator is complete, add it to the "Home" component as the only component, ie `<Calculator />` and test that it is working correctly.

---

## Automated Testing

Now that we know our calculator is working correctly, we should configure our E2E test to correctly test its functionality. Begin by editing your existing `spec.cy.js` according to the following specification:

- Write an **end-to-end Cypress test suite** to verify basic calculator functionality.
- Each test will perform a complete arithmetic operation and verify the display output.

### Tests to write (4 Separate Tests):

1. **Addition:** Test that clicking the buttons for `5`, `+`, `3`, and `=` results in the display showing `8`.
2. **Subtraction:** Test that clicking the buttons for `1`, `0`, `-`, `4`, and `=` results in the display showing `6`.
3. **Multiplication:** Test that clicking the buttons for `6`, `*`, `7`, and `=` results in the display showing `42`.
4. **Division:** Test that clicking the buttons for `1`, `5`, `/`, `3`, and `=` results in the display showing `5`.

Once you have confirmed that these tests are running correctly, create a **GitHub workflow** (`.github/workflows/ci.yaml`) that runs the tests on `push` (see: Running our First Workflow / Adding Unit / E2E Testing).

Finally, create a **GitHub repository** and check in your code. You should see your action running in the **"Actions"** tab.

---

## New Feature

Now that our Continuous Integration is all set up, with tests on GitHub, let's add a simple new feature:

- To begin, checkout a new branch locally:
  ```bash
  git checkout -b my-feature
  ```
  The branch can be called whatever you like.
- Within this branch, add a new **"E" button** to your calculator to support scientific notation (recall: `"5E3"` results in `5000`).
- Push your branch to GitHub and **make a pull request**.
- Ensure that your **tests are still passing** and merge the pull request into your main (or master) branch.
- Switch to (ie: "checkout") your main (or master) branch locally and **pull** the main (or master) branch from GitHub to update it after the merge.
