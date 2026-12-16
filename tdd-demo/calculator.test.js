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
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Finite numbers required');
    }
    return a * b;
}

function divide() {
    throw new Error('Not implemented');
}

function average() {
    throw new Error('Not implemented');
}

module.exports = { add, subtract, multiply, divide, average };
