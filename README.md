# Code Copy Button Documentation

## Purpose
This script copies code to the clipboard when triggered by a Storyline button click.

## How to Use

1. **Place your code** inside the backticks in `codeToCopy`:
   ```javascript
   var codeToCopy = `
   // Your code here
   `;
   ```

2. **Add to Storyline**: 
   - Create a button/trigger
   - Add "Execute JavaScript" action
   - Paste this entire script

3. **Test**: Click the button - you'll see a success/failure alert

## Escaping Rules

### Rule 1: Backticks inside backticks
**Escape with backslash:**
```javascript
var codeToCopy = `
This is a \`backtick\` inside
`;
```

### Rule 2: ${} template literals
**Escape the dollar sign:**
```javascript
var codeToCopy = `
let name = \${userName};
`;
```

### Rule 3: Multiple consecutive backticks
**Escape each one:**
```javascript
var codeToCopy = `
Code block: \`\`\`javascript
`;
```

## Quick Reference
- `` ` `` becomes `` \` ``
- `${}` becomes `\${}`
- Backslash `\` becomes `\\` (if needed literally)

## Example
```javascript
var codeToCopy = `
function greet(name) {
  console.log(\`Hello \${name}!\`);
}
`;
```
