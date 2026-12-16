function validateNumbers(values) {
    if (values.some(value => !Number.isFinite(value))) {
        throw new TypeError('Finite numbers required');
    }
}

function add(a, b) {
    validateNumbers([a, b]);
    return a + b;
}

function subtract(a, b) {
    validateNumbers([a, b]);
    return a - b;
}

function multiply(a, b) {
    validateNumbers([a, b]);
    return a * b;
}

function divide(a, b) {
    validateNumbers([a, b]);

    if (b === 0) {
        throw new RangeError('Division by zero');
    }

    return a / b;
}

function average(values) {
    if (!Array.isArray(values) || values.length === 0) {
        throw new RangeError('Non-empty array required');
    }

    validateNumbers(values);

    return values.reduce(
        (sum, value) => sum + value, 0
    ) / values.length;
}

module.exports = { add, subtract, multiply, divide, average };
