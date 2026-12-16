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
