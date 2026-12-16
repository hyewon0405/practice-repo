const test = require('node:test');
const assert = require('node:assert/strict');

const {
    add,
    subtract,
    multiply,
    divide,
    average
} = require('./calculator');

test('calculator exports five functions', () => {
    for (const fn of [add, subtract, multiply, divide, average]) {
        assert.equal(typeof fn, 'function');
    }
});

test('add handles numbers and rejects invalid input', () => {
    assert.equal(add(2, 3), 5);
    assert.equal(add(-2, 2), 0);
    assert.throws(() => add('2', 3), TypeError);
});

// RED phase: addition test
