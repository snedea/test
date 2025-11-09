# Testing Documentation

## Overview

The Test Calculator project uses Jest as its testing framework, providing comprehensive test coverage for all functionality.

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm test -- --watch
```

### Run Tests with Coverage

```bash
npm test -- --coverage
```

## Test Structure

### Test Organization

Tests are organized by function in `tests/calculator.test.js`:

```
Calculator
├── add
│   ├── adds positive numbers
│   ├── adds negative numbers
│   ├── adds zero
│   ├── adds decimals
│   └── throws error for non-number inputs
├── subtract
│   ├── subtracts positive numbers
│   ├── subtracts negative numbers
│   ├── subtracts zero
│   └── throws error for non-number inputs
├── multiply
│   ├── multiplies positive numbers
│   ├── multiplies negative numbers
│   ├── multiplies by zero
│   ├── multiplies by one
│   └── throws error for non-number inputs
└── divide
    ├── divides positive numbers
    ├── divides negative numbers
    ├── throws error on division by zero
    ├── handles decimal division
    └── throws error for non-number inputs
```

## Test Coverage

### Current Coverage: 100%

- **Functions**: 4/4 (100%)
- **Lines**: 32/32 (100%)
- **Branches**: 16/16 (100%)
- **Test Cases**: 19 total

### Coverage Breakdown

| Function | Tests | Coverage |
|----------|-------|----------|
| add      | 5     | 100%     |
| subtract | 4     | 100%     |
| multiply | 5     | 100%     |
| divide   | 5     | 100%     |

## Test Cases Explained

### Addition Tests

1. **Positive numbers**: Verifies basic addition works
2. **Negative numbers**: Ensures correct handling of negatives
3. **Zero**: Tests identity property (a + 0 = a)
4. **Decimals**: Validates floating-point arithmetic
5. **Error handling**: Checks type validation

### Subtraction Tests

1. **Positive numbers**: Verifies basic subtraction
2. **Negative numbers**: Tests with negative operands
3. **Zero**: Tests identity property (a - 0 = a)
4. **Error handling**: Validates input types

### Multiplication Tests

1. **Positive numbers**: Basic multiplication
2. **Negative numbers**: Tests sign handling
3. **Zero**: Tests zero property (a × 0 = 0)
4. **One**: Tests identity property (a × 1 = a)
5. **Error handling**: Input validation

### Division Tests

1. **Positive numbers**: Basic division
2. **Negative numbers**: Sign handling
3. **Division by zero**: Critical error case
4. **Decimal results**: Floating-point division
5. **Error handling**: Input validation

## Adding New Tests

### Test Template

```javascript
describe('newFunction', () => {
  test('description of what it tests', () => {
    expect(newFunction(input)).toBe(expectedOutput);
  });

  test('throws error for invalid input', () => {
    expect(() => newFunction(invalidInput)).toThrow('Error message');
  });
});
```

### Best Practices

1. **Test one thing**: Each test should validate one specific behavior
2. **Descriptive names**: Test names should clearly state what they verify
3. **Arrange-Act-Assert**: Follow the AAA pattern
4. **Edge cases**: Always test boundary conditions
5. **Error cases**: Test error handling paths

## Test Results (Latest Run)

```
Test Suites: 1 passed, 1 total
Tests:       19 passed, 19 total
Snapshots:   0 total
Time:        0.165s
```

## Continuous Integration

For CI/CD pipelines, run:

```bash
npm test -- --ci --coverage
```

This ensures:
- Tests run in CI mode (no watch)
- Coverage report is generated
- Exit code reflects test status

## Debugging Tests

### Run specific test file

```bash
npm test calculator.test.js
```

### Run tests matching pattern

```bash
npm test -- -t "add"
```

### Verbose output

```bash
npm test -- --verbose
```

## Test Quality Metrics

- ✅ All edge cases covered
- ✅ Error paths tested
- ✅ 100% code coverage
- ✅ Fast execution (< 1 second)
- ✅ No flaky tests
- ✅ Clear, maintainable test code
