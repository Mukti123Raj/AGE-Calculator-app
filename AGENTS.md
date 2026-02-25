# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

Static Age Calculator web app — vanilla HTML/CSS/JS with zero external dependencies, no build step, no package manager, no tests, no linter.

### Running the app

Serve the project root with any static HTTP server:

```
python3 -m http.server 8080
```

Then open `http://localhost:8080/index.html` in a browser.

### Known gotcha: case-sensitive script reference

`index.html` references `Script.js` (capital S), but the file on disk is `script.js` (lowercase). On Linux's case-sensitive filesystem this causes a 404. A symlink `Script.js -> script.js` is created by the update script to work around this without modifying existing code.

### Lint / Test / Build

No linter, test framework, or build system is configured in this project.
