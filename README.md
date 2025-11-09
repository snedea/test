# Test Calculator

A simple calculator library for testing the Context Foundry autonomous build system.

## Features

- Addition, subtraction, multiplication, and division operations
- Input validation and error handling
- Comprehensive test coverage
- Clean, documented code

## Installation

```bash
npm install
```

## Usage

```javascript
const { add, subtract, multiply, divide } = require('./src/calculator');

console.log(add(2, 3));        // 5
console.log(subtract(10, 4));  // 6
console.log(multiply(3, 7));   // 21
console.log(divide(15, 3));    // 5
```

## Testing

Run the test suite:

```bash
npm test
```

## Project Structure

```
test/
├── src/
│   └── calculator.js      # Core calculator module
├── tests/
│   └── calculator.test.js # Jest test suite
├── package.json           # Dependencies and scripts
└── README.md             # Documentation
```

## Technologies

- Node.js
- Jest (testing framework)

🤖 Generated with Context Foundry
