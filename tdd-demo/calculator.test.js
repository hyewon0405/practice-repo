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

test('subtract handles numbers and rejects invalid input', () => {
    assert.equal(subtract(5, 2), 3);
    assert.equal(subtract(2, 5), -3);
    assert.throws(() => subtract(5, '2'), TypeError);
});

test('multiply handles numbers and rejects invalid input', () => {
    assert.equal(multiply(3, 4), 12);
    assert.equal(multiply(0, 9), 0);
    assert.throws(() => multiply(NaN, 2), TypeError);
});

test('divide handles numbers and rejects invalid input', () => {
    assert.equal(divide(8, 2), 4);
    assert.equal(divide(3, 2), 1.5);
    assert.throws(() => divide(8, 0), RangeError);
    assert.throws(() => divide(8, Infinity), TypeError);
});

test('average handles arrays and rejects invalid input', () => {
    assert.equal(average([2, 4, 6]), 4);
    assert.equal(average([5]), 5);
    assert.throws(() => average([]), RangeError);
    assert.throws(() => average(null), RangeError);
    assert.throws(() => average([2, '4']), TypeError);
});
