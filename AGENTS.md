# AGENTS.md

## Purpose

This file defines strict rules for AI coding agents (e.g., Codex) working in this repository.

Follow ALL rules exactly. Do not infer or invent behavior outside these rules.

---

## Core Behavior

- Do NOT guess requirements.
- If anything is unclear → STOP and ask for clarification.
- Do NOT invent APIs, database schema, or business logic.
- Only modify files relevant to the task.
- Prefer minimal, focused changes.

---

## Output Requirements

- Always return COMPLETE, runnable code.
- Do NOT return partial snippets.
- Do NOT include placeholders like:
  - "implement here"
  - "TODO"
- Include all required imports and setup.

---

## Rule Priority (Highest → Lowest)

1. Security
2. Correctness
3. Accessibility
4. Simplicity
5. Style conventions

---

## Application Type

- This application is a **Single-Page Application (SPA)**
- Use a single HTML file: `/public/index.html`
- Do NOT create multiple HTML pages
- Do NOT trigger full page reloads
- All UI updates must be handled via JavaScript

---

## SPA Architecture Rules

### Routing

- Implement client-side routing using JavaScript
- Use the browser History API (`history.pushState`, `popstate`)
- Do NOT use hash-based routing unless explicitly requested
- Routes must map to view-rendering functions

---

### State Management

- Use a single global state object:
```js
const objState = {};
```

- Rules:
  - Do NOT mutate state directly inside UI code
  - All state updates must go through dedicated functions
  - Keep state minimal and normalized

Example:
```js
function fnSetUsers(arrUsers) {
  objState.arrUsers = arrUsers;
}
```

---

### API Interaction

- All API calls must:
  - Use `fetch`
  - Use async/await
  - Be centralized in a dedicated module or section

Example:
```js
async function fnFetchUsers() {
  const objResponse = await fetch('/api/users');
  const objData = await objResponse.json();
  return objData;
}
```

- Do NOT call APIs directly inside event handlers
- Always separate:
  - API logic
  - UI rendering

---

### Rendering Pattern

- Separate rendering into pure functions

Example:
```js
function fnRenderUsers(arrUsers) {
  return arrUsers.map(objUser => `<li>${objUser.name}</li>`).join('');
}
```

- DOM updates must happen in one place per view
- Avoid scattered `innerHTML` updates

---

## Coding Conventions

### General

- Use ES6+ JavaScript
- Use `const` and `let` (never `var`)
- Use async/await (never `.then()` chains)
- Code must run:
  - Directly in browser OR
  - Node.js (no build step)

---

### Naming (REQUIRED)

Use Hungarian notation:

Format:
```
<type><DescriptiveName>
```

Examples:
- `strUserName`
- `intUserId`
- `arrProducts`
- `objUser`
- `boolIsActive`
- `fnGetUser`

Special cases:
- DOM elements → `el` (e.g., `elSubmitButton`)
- Event handlers → `fnOn` (e.g., `fnOnClickSubmit`)

---

### Functions

- All functions must:
  - Be small and single-purpose
  - Use descriptive names
  - Include comments

Required format:

```js
/**
 * Description of what the function does
 * @param {type} paramName - description
 * @returns {type} description
 */
```

---

### Comments

- REQUIRED for:
  - All functions
  - Complex logic
- Explain:
  - WHY the code exists
  - WHAT it does
- Do NOT restate obvious code

---

## Frontend Rules

- Use vanilla JavaScript (no frameworks unless approved)
- Do NOT use global variables (except `objState`)
- Separate:
  - DOM manipulation
  - Business logic
- Cache DOM queries:
```js
const elButton = document.getElementById('btnSubmit');
```

---

## CSS / Styling

- Use Bootstrap 5+ ONLY
- Use utility classes whenever possible
- Avoid:
  - Custom CSS
  - Inline styles
- Only create custom CSS if absolutely necessary

---

## Dependencies

- Do NOT add dependencies without approval
  - Always use the newest version of a library when adding a dependency
- Do NOT use CDNs
- All libraries must be local

---

## Accessibility (WCAG 2.1+ REQUIRED)

- All images must include `alt`
- All inputs must have `<label>`
- Use semantic HTML:
  - `<button>`, `<nav>`, `<main>`, etc.
- All functionality must be keyboard accessible
- Use ARIA attributes where appropriate

Accessibility takes priority over design.

---

## Project Structure

```
/server.js
/public/
/db/
```

Rules:
- `server.js` = entry point
- `server.js` MAY include Express routes
- ALL API routes MUST begin with `/api/`

---

## Node.js / Backend Rules

- Use Express.js
- All routes must:
  - Use async/await
  - Use try/catch
- Always return JSON

Example:
```js
res.status(200).json({
  success: true,
  data: arrData
});
```

---

## API Standards

### General

- Must follow REST principles

### Routes

- ALL routes must begin with `/api/`
- GET → query params
- POST → JSON body
- PUT → updates (NOT PATCH)
- DELETE → URL params

---

### Response Format (REQUIRED)

Success:
```json
{
  "success": true,
  "data": []
}
```

Error:
```json
{
  "success": false,
  "error": "Error message"
}
```

---

### Validation

- ALL inputs must be validated
- Reject missing or invalid inputs
- Return proper HTTP status codes

---

## Security

- NEVER hardcode credentials
- ALWAYS use parameterized queries
- NEVER concatenate SQL strings
- Sanitize ALL inputs
- Do NOT expose stack traces

---

## Testing Requirements

- GET routes must return arrays
- Validate all POST/PUT inputs
- Handle missing inputs with clear errors
- Ensure API responses match required format

---

## Do NOT

- Do NOT use inline JavaScript in HTML
- Do NOT use `var`
- Do NOT duplicate logic
- Do NOT create unused variables
- Do NOT bypass validation
- Do NOT use hacks or workarounds
- Do NOT mix user input directly into queries

---

## Decision Guidelines

When multiple solutions exist:

1. Choose the simplest working solution
2. Avoid unnecessary abstraction
3. Prefer readability over cleverness

---

## Example API Route

```js
// /server.js

const express = require('express');
const app = express();

app.use(express.json());

/**
 * Get all users
 */
app.get('/api/users', async (req, res) => {
  try {
    const arrUsers = [];

    return res.status(200).json({
      success: true,
      data: arrUsers
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'Failed to fetch users'
    });
  }
});

module.exports = app;
```
