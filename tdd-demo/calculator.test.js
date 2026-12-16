function validateNumbers(values) {
    if (values.some(value => !Number.isFinite(value))) {
        throw new TypeError('Finite numbers required');
    }
}

function add(a, b) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Finite numbers required');
    }
    return a + b;
}

function subtract() {
    throw new Error('Not implemented');
}

function multiply() {
    throw new Error('Not implemented');
}

function divide() {
    throw new Error('Not implemented');
}

function average() {
    throw new Error('Not implemented');
}

module.exports = { add, subtract, multiply, divide, average };
