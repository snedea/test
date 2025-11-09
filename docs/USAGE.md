# Usage Guide

## Getting Started

The calculator module provides four basic arithmetic operations.

## Importing the Module

```javascript
const { add, subtract, multiply, divide } = require('./src/calculator');
```

Or import specific functions:

```javascript
const { add } = require('./src/calculator');
```

## Basic Usage Examples

### Addition

```javascript
const result = add(5, 3);
console.log(result); // Output: 8

// Works with negative numbers
const result2 = add(-5, 3);
console.log(result2); // Output: -2

// Works with decimals
const result3 = add(1.5, 2.5);
console.log(result3); // Output: 4
```

### Subtraction

```javascript
const result = subtract(10, 3);
console.log(result); // Output: 7

// Works with negative numbers
const result2 = subtract(-5, -3);
console.log(result2); // Output: -2
```

### Multiplication

```javascript
const result = multiply(4, 5);
console.log(result); // Output: 20

// Works with zero
const result2 = multiply(5, 0);
console.log(result2); // Output: 0
```

### Division

```javascript
const result = divide(10, 2);
console.log(result); // Output: 5

// Works with decimals
const result2 = divide(5, 2);
console.log(result2); // Output: 2.5
```

## Error Handling

All functions validate inputs and throw errors for invalid usage:

### Invalid Input Types

```javascript
try {
  add('5', 3);
} catch (error) {
  console.error(error.message); // "Both arguments must be numbers"
}
```

### Division by Zero

```javascript
try {
  divide(10, 0);
} catch (error) {
  console.error(error.message); // "Cannot divide by zero"
}
```

## Advanced Usage

### Chaining Operations

```javascript
const result = add(multiply(2, 3), divide(10, 2));
console.log(result); // Output: 11 (6 + 5)
```

### Using with Functions

```javascript
function calculateTotal(prices) {
  return prices.reduce((total, price) => add(total, price), 0);
}

const total = calculateTotal([10.99, 5.50, 3.25]);
console.log(total); // Output: 19.74
```

## Best Practices

1. **Always validate inputs**: The module validates for you, but wrap calls in try-catch for production use
2. **Handle division carefully**: Always check for potential division by zero
3. **Use appropriate data types**: Pass numbers, not strings
4. **Document your calculations**: Add comments for complex arithmetic operations
